import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

// Vitest does not expose global afterEach by default, so register RTL cleanup explicitly.
afterEach(() => {
  cleanup();
});
