import { afterEach, describe, expect, it, vi } from 'vitest';
import { api, ApiError } from '../api-service';

describe('api client', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('returns undefined for successful 204 responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 204 }));
    await expect(api.delete('/api/v1/templates/1')).resolves.toBeUndefined();
  });

  it('throws a typed ApiError with validation errors for failed requests', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 422,
      json: async () => ({
        message: 'The name field is required.',
        errors: { name: ['The name field is required.'] },
      }),
    }));

    await expect(api.post('/api/v1/templates', {})).rejects.toMatchObject({
      name: 'ApiError',
      status: 422,
      errors: { name: ['The name field is required.'] },
    });
    expect(ApiError).toBeDefined();
  });
});
