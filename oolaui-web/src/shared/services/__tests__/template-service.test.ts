import { afterEach, describe, expect, it, vi } from 'vitest';
import { templateService } from '../template-service';

describe('templateService', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('requests the template collection using the backend search parameter', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ data: [], meta: { categories: [] } }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await templateService.list({ search: 'student portal' });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(String(fetchMock.mock.calls[0][0])).toContain('/api/v1/templates?q=student+portal');

    const requestOptions = fetchMock.mock.calls[0][1] as RequestInit;
    expect(new Headers(requestOptions?.headers).get('Accept')).toBe('application/json');
    // Oola UI uses Sanctum personal-access tokens via Authorization: Bearer,
    // not cookie-based session authentication for API requests.
    expect(requestOptions?.credentials).toBeUndefined();
  });

  it('creates a template using the typed payload', async () => {
    const created = { id: 7, name: 'Student Portal', slug: 'student-portal', regions: ['header', 'content'] };
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ({ data: created }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await templateService.create({
      name: 'Student Portal',
      regions: ['header', 'content'],
    });

    expect(result.data).toEqual(created);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: 'POST',
      body: JSON.stringify({ name: 'Student Portal', regions: ['header', 'content'] }),
    });
  });
});
