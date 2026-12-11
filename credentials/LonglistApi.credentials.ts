import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LonglistApi implements ICredentialType {
	name = 'longlistApi';

	displayName = 'Longlist API';

	icon = {
		light: 'file:../nodes/Longlist/longlist.svg',
		dark: 'file:../nodes/Longlist/longlist.dark.svg',
	} as const;

	documentationUrl =
		'https://github.com/longlistio/n8n-nodes-longlist?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Make a personal API key in Longlist under Settings, My integrations',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.longlist.io/v1',
			url: '/me/',
		},
	};
}
