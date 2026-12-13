'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.SerpWiz = void 0;

const show = (...operation) => ({ show: { operation } });
const q = (name, routing = name) => ({ routing: { send: { type: 'query', property: routing } } });
const split = {
  displayName: 'Split Results Into Items', name: 'splitResults', type: 'boolean', default: true, displayOptions: show('search', 'maps'),
  description: 'Whether to output one item per search result or place, instead of the whole response as one item',
};

class SerpWiz {
  constructor() {
    this.description = {
      displayName: 'SerpWiz',
      name: 'serpWiz',
      icon: 'file:serpwiz.svg',
      group: ['transform'],
      version: 1,
      subtitle: '={{$parameter["operation"]}}',
      description: 'Real-time Google Search and Google Maps results ($0.15 per 1,000 queries)',
      defaults: { name: 'SerpWiz' },
      inputs: ['main'],
      outputs: ['main'],
      usableAsTool: true,
      credentials: [{ name: 'serpWizApi', required: true }],
      requestDefaults: { baseURL: 'https://api.serpwiz.com', headers: { Accept: 'application/json' } },
      properties: [
        {
          displayName: 'Operation', name: 'operation', type: 'options', noDataExpression: true, default: 'search',
          options: [
            { name: 'Google Search', value: 'search', action: 'Search Google', description: 'Organic results, ads, top stories, knowledge panel and related searches',
              routing: { request: { method: 'GET', url: '/v1/google/search' }, output: { postReceive: [{ type: 'rootProperty', enabled: '={{$parameter.splitResults}}', properties: { property: 'results' } }] } } },
            { name: 'Google Maps', value: 'maps', action: 'Search Google Maps', description: 'Up to 200 places per query, with optional reviews and popular times',
              routing: { request: { method: 'GET', url: '/v1/google/maps' }, output: { postReceive: [{ type: 'rootProperty', enabled: '={{$parameter.splitResults}}', properties: { property: 'results' } }] } } },
            { name: 'Get Account', value: 'account', action: 'Get account balance', description: 'Remaining queries, plan and rate limit (free)',
              routing: { request: { method: 'GET', url: '/v1/account' } } },
          ],
        },
        { displayName: 'Query', name: 'q', type: 'string', default: '', required: true, placeholder: 'best crm for startups', displayOptions: show('search'), ...q('q') },
        { displayName: 'Query', name: 'mapsQuery', type: 'string', default: '', required: true, placeholder: 'dentists in austin tx', displayOptions: show('maps'), ...q('mapsQuery', 'q') },
        { displayName: 'Number of Places', name: 'num', type: 'number', default: 20, typeOptions: { minValue: 1, maxValue: 200 }, displayOptions: show('maps'),
          description: 'Up to 200 places, still 1 query', ...q('num') },
        split,
        {
          displayName: 'Additional Fields', name: 'searchFields', type: 'collection', placeholder: 'Add Field', default: {}, displayOptions: show('search'),
          options: [
            { displayName: 'Country (gl)', name: 'gl', type: 'string', default: 'us', description: 'Two-letter country code', ...q('gl') },
            { displayName: 'Language (hl)', name: 'hl', type: 'string', default: 'en', ...q('hl') },
            { displayName: 'Page', name: 'page', type: 'number', default: 1, typeOptions: { minValue: 1, maxValue: 100 }, description: 'Each page is 1 query', ...q('page') },
            { displayName: 'Time Filter (tbs)', name: 'tbs', type: 'options', default: 'qdr:d', ...q('tbs'),
              options: [{ name: 'Past Hour', value: 'qdr:h' }, { name: 'Past Day', value: 'qdr:d' }, { name: 'Past Week', value: 'qdr:w' }, { name: 'Past Month', value: 'qdr:m' }, { name: 'Past Year', value: 'qdr:y' }, { name: 'Verbatim', value: 'li:1' }] },
          ],
        },
        {
          displayName: 'Additional Fields', name: 'mapsFields', type: 'collection', placeholder: 'Add Field', default: {}, displayOptions: show('maps'),
          options: [
            { displayName: 'Location', name: 'location', type: 'string', default: '', placeholder: 'Austin, TX', ...q('location') },
            { displayName: 'Country (gl)', name: 'gl', type: 'string', default: 'us', ...q('gl') },
            { displayName: 'Language (hl)', name: 'hl', type: 'string', default: 'en', ...q('hl') },
            { displayName: 'Latitude', name: 'lat', type: 'number', default: 0, typeOptions: { numberPrecision: 6 }, ...q('lat') },
            { displayName: 'Longitude', name: 'lng', type: 'number', default: 0, typeOptions: { numberPrecision: 6 }, ...q('lng') },
            { displayName: 'Radius (km)', name: 'radius_km', type: 'number', default: 5, ...q('radius_km') },
            { displayName: 'Place Details', name: 'place_details', type: 'boolean', default: true, ...q('place_details') },
            { displayName: 'Popular Times', name: 'popular_times', type: 'boolean', default: true, ...q('popular_times') },
            { displayName: 'Reviews', name: 'reviews', type: 'boolean', default: true, ...q('reviews') },
            { displayName: 'Max Reviews', name: 'max_reviews', type: 'number', default: 20, typeOptions: { minValue: 1, maxValue: 1000 }, ...q('max_reviews') },
            { displayName: 'Skip Closed Places', name: 'skip_closed', type: 'boolean', default: true, ...q('skip_closed') },
          ],
        },
      ],
    };
  }
}
exports.SerpWiz = SerpWiz;
