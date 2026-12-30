import { afterEach, describe, expect, it, vi } from 'vitest';
import { templateService } from '../template-service';

describe('templateService', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('requests the template collection with search and pagination filters', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ data: [], meta: { total: 0 } }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await templateService.list({ page: 2, search: 'student portal' });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(String(fetchMock.mock.calls[0][0])).toContain('/api/v1/templates?page=2&search=student+portal');
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ credentials: 'include' });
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
