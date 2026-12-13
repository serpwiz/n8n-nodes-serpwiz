'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.SerpWizApi = void 0;

class SerpWizApi {
  constructor() {
    this.name = 'serpWizApi';
    this.displayName = 'SerpWiz API';
    this.documentationUrl = 'https://serpwiz.com/docs/authentication';
    this.properties = [{
      displayName: 'API Key', name: 'apiKey', type: 'string', typeOptions: { password: true }, default: '',
      description: 'Your SerpWiz API key (starts with sw_live_). Get one free at https://serpwiz.com/dashboard/keys',
    }];
    this.authenticate = { type: 'generic', properties: { headers: { 'X-API-Key': '={{$credentials.apiKey}}' } } };
    this.test = { request: { baseURL: 'https://api.serpwiz.com', url: '/v1/account' } };
  }
}
exports.SerpWizApi = SerpWizApi;
