## 2024-05-21 - Testing Global Mutable State in Modules
**Vulnerability:** N/A (Test Engineering)
**Learning:** Testing side-effects of module-level execution (like `mapboxgl.accessToken = ...`) is difficult with Jest `import *` mocks.
**Prevention:** Use `Object.defineProperty` or getters/setters in the mock definition to capture assignments to properties on the mocked module.
