import animatePath from './AnimatePath';
import * as turf from '@turf/turf';

// Mock dependencies
jest.mock('mapbox-gl', () => ({
  MercatorCoordinate: {
    fromLngLat: jest.fn(() => ({ x: 0, y: 0, z: 0 })),
  },
  Map: jest.fn(),
}));

jest.mock('@turf/turf', () => ({
  __esModule: true,
  lineDistance: jest.fn(),
  along: jest.fn(),
  bbox: jest.fn(),
}));

describe('animatePath', () => {
  let mockMap: any;
  let setElevation: jest.Mock;
  let setDistance: jest.Mock;
  let requestAnimationFrameSpy: jest.SpyInstance;

  beforeEach(() => {
    mockMap = {
      queryTerrainElevation: jest.fn(() => 100),
      setPaintProperty: jest.fn(),
      getFreeCameraOptions: jest.fn(() => ({
        setPitchBearing: jest.fn(),
        position: null
      })),
      setFreeCameraOptions: jest.fn(),
    };

    setElevation = jest.fn();
    setDistance = jest.fn();

    // Setup turf mocks
    (turf.lineDistance as jest.Mock).mockReturnValue(1000);
    (turf.along as jest.Mock).mockReturnValue({ geometry: { coordinates: [0, 0] } });

    // Mock requestAnimationFrame to capture the callback
    requestAnimationFrameSpy = jest.spyOn(window, 'requestAnimationFrame');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('mocks turf correctly', () => {
      const result = turf.along({} as any, 0);
      expect(result).toEqual({ geometry: { coordinates: [0, 0] } });
  });

  it('throttles setElevation and setDistance calls and ensures final update', async () => {
    let frameCallback: any;
    requestAnimationFrameSpy.mockImplementation((cb) => {
      frameCallback = cb;
      return 0;
    });

    const mockPath: any = {
        type: 'Feature',
        geometry: {
            type: 'LineString',
            coordinates: [[0, 0], [1, 1]] // dummy coordinates
        }
    };

    animatePath({
      map: mockMap,
      duration: 1000,
      path: mockPath,
      startBearing: 0,
      startAltitude: 1000,
      pitch: 0,
      setElevation,
      setDistance
    });

    // First call initiates the loop
    expect(frameCallback).toBeDefined();

    // Simulate frames

    // Frame 1 at 0ms. 0 - 0 > 100 is False. No update.
    await frameCallback(0);
    expect(setElevation).toHaveBeenCalledTimes(0);

    // Frame 2 at 16ms. 16 - 0 > 100 is False.
    await frameCallback(16);
    expect(setElevation).toHaveBeenCalledTimes(0);

    // Frame at 120ms. 120 - 0 > 100 is True. Update.
    await frameCallback(120);
    expect(setElevation).toHaveBeenCalledTimes(1);

    // Frame at 230ms. 230 - 120 > 100 is True. Update.
    await frameCallback(230);
    expect(setElevation).toHaveBeenCalledTimes(2);

    // Frame at 1001ms (end of animation)
    await frameCallback(1001);

    // Should verify it called setDistance with 1000.00
    expect(setDistance).toHaveBeenLastCalledWith("1000.00");

    // Should call setElevation one more time (total 3)
    expect(setElevation).toHaveBeenCalledTimes(3);

  });
});
