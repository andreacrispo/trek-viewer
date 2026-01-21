
import * as mapboxgl from 'mapbox-gl';

jest.mock('mapbox-gl', () => {
  let token = '';
  return {
    Map: jest.fn(),
    get accessToken() { return token; },
    set accessToken(v) { token = v; },
  };
});

jest.mock('../hooks/useVideoMap', () => ({
  __esModule: true,
  default: () => ({
    mapContainer: { current: null },
    elevation: 0,
    distance: 0
  })
}));

describe('Map component security', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
    // Reset the mocked accessToken
    (require('mapbox-gl') as any).accessToken = '';
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('sets access token from environment variable', () => {
    process.env.REACT_APP_MAPBOX_ACCESS_TOKEN = 'test-token';

    // We need to re-require the module to trigger the top-level code
    require('./Map');

    // Check if mapboxgl.accessToken was set
    const mb = require('mapbox-gl');
    expect(mb.accessToken).toBe('test-token');
  });

  test('logs error if access token is missing', () => {
    delete process.env.REACT_APP_MAPBOX_ACCESS_TOKEN;
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    require('./Map');

    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('REACT_APP_MAPBOX_ACCESS_TOKEN is missing'));
    consoleSpy.mockRestore();
  });
});
