import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class SerpWizApi implements ICredentialType {
	name = 'serpWizApi';

	displayName = 'SerpWiz API';

	icon: Icon = { light: 'file:../icons/serpwiz.svg', dark: 'file:../icons/serpwiz.dark.svg' };

	documentationUrl = 'https://serpwiz.com/docs/authentication';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your SerpWiz API key. Create one for free at https://serpwiz.com/dashboard/keys (1,000 free queries a month, no card).',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.serpwiz.com',
			url: '/v1/account',
			method: 'GET',
		},
	};
}
