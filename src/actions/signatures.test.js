import { getGeneSets } from './signatures';
import signatures from '../reducers/signatures';

test('fetches MyGeneSet pages by organism and indexes memberships locally', async () => {
  const originalFetch = global.fetch;
  const page = (id) => ({
    ok: true,
    json: async () => ({
      total: 1001,
      hits: [{
        _id: id,
        name: 'Example ' + id,
        source: 'example',
        example: { url: 'https://example.org/' + id },
        count: 1,
        genes: [{ mygene_id: '42' }]
      }]
    })
  });
  const fetchPage = jest.fn()
    .mockResolvedValueOnce(page('a'))
    .mockResolvedValueOnce(page('b'));
  global.fetch = fetchPage;
  let state;
  try {
    await getGeneSets(1234)(({ type, payload, meta }) => {
      state = signatures(state, type, payload, meta);
    });
  } finally {
    if (originalFetch === undefined)
      delete global.fetch;
    else
      global.fetch = originalFetch;
  }

  expect(fetchPage).toHaveBeenCalledTimes(2);
  fetchPage.mock.calls.forEach(([url], index) => {
    const request = new URL(url);
    expect(request.origin + request.pathname).toBe('https://mygeneset.info/v1/query');
    expect(Object.fromEntries(request.searchParams)).toEqual({
      species: '1234', fields: 'all', always_list: 'genes',
      from: String(index * 1000), size: '1000'
    });
  });
  expect(state.geneSetIndex.genes).toEqual({ 42: ['a', 'b'] });
  expect(state.geneSetIndex.bgtotal).toBe(1);
  expect(state.geneSetIndex.sets.b).toEqual({
    name: 'Example b', dbase: 'example', url: 'https://example.org/b', size: 1
  });
});
