/**
 * Test Setup & Configuration
 */
global.API_BASE_URL = 'http://localhost:8000';

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ success: true })
  })
);

// Mock localStorage with in-memory backing store
const localStorageStore = {};
global.localStorage = {
  getItem: jest.fn((key) => (key in localStorageStore ? localStorageStore[key] : null)),
  setItem: jest.fn((key, value) => {
    localStorageStore[key] = value;
  }),
  removeItem: jest.fn((key) => {
    delete localStorageStore[key];
  }),
  clear: jest.fn(() => {
    Object.keys(localStorageStore).forEach((key) => {
      delete localStorageStore[key];
    });
  })
};
