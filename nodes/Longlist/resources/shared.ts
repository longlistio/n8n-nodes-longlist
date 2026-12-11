import type { INodeProperties } from 'n8n-workflow';

type Show = { resource: string[]; operation: string[] };

export const list = '={{ $value.split(",").map(item => item.trim()).filter(item => item) }}';

export const one = '={{ $value.trim() ? [$value.trim()] : [] }}';

export function recordId(
	show: Show,
	name: string,
	displayName: string,
	placeholder: string,
): INodeProperties {
	return {
		displayName,
		name,
		type: 'string',
		required: true,
		default: '',
		placeholder,
		displayOptions: { show },
	};
}

export function many(show: Show, filters: INodeProperties[]): INodeProperties[] {
	return [
		{
			displayName: 'Return All',
			name: 'returnAll',
			type: 'boolean',
			displayOptions: { show },
			default: false,
			description: 'Whether to return all results or only up to a given limit',
			routing: {
				send: { paginate: '={{ $value }}' },
				operations: {
					pagination: {
						type: 'generic',
						properties: {
							continue: '={{ !!$response.body.next_cursor }}',
							request: {
								qs: {
									limit: 100,
									cursor: '={{ $response.body.next_cursor }}',
								},
							},
						},
					},
				},
			},
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			displayOptions: { show: { ...show, returnAll: [false] } },
			typeOptions: { minValue: 1, maxValue: 100 },
			default: 50,
			description: 'Max number of results to return',
			routing: {
				send: { type: 'query', property: 'limit' },
				output: { maxResults: '={{ $value }}' },
			},
		},
		{
			displayName: 'Filters',
			name: 'filters',
			type: 'collection',
			placeholder: 'Add Filter',
			default: {},
			displayOptions: { show },
			options: [
				...filters,
				{
					displayName: 'Created After',
					name: 'created_after',
					type: 'dateTime',
					default: '',
					routing: { send: { type: 'query', property: 'created_after' } },
				},
				{
					displayName: 'Updated After',
					name: 'updated_after',
					type: 'dateTime',
					default: '',
					routing: { send: { type: 'query', property: 'updated_after' } },
				},
			],
		},
	];
}

export function query(name: string, displayName: string, description: string): INodeProperties {
	return {
		displayName,
		name,
		type: 'string',
		default: '',
		description,
		routing: { send: { type: 'query', property: name } },
	};
}

export function body(
	name: string,
	displayName: string,
	extra: Partial<INodeProperties> = {},
	value?: string,
): INodeProperties {
	return {
		displayName,
		name,
		type: 'string',
		default: '',
		...extra,
		routing: { send: { type: 'body', property: name, ...(value ? { value } : {}) } },
	} as INodeProperties;
}

export const pageOfData = {
	postReceive: [{ type: 'rootProperty' as const, properties: { property: 'data' } }],
};

export const owner = body('owner', 'Owner Email', {
	placeholder: 'name@agency.com',
	description: 'The email of the teammate who owns the record',
});

export const tags = body('tags', 'Tags', { description: 'Comma-separated tags' }, list);

export const addTags = body(
	'add_tags',
	'Add Tags',
	{ description: 'Comma-separated tags to add' },
	list,
);

export const removeTags = body(
	'remove_tags',
	'Remove Tags',
	{ description: 'Comma-separated tags to remove' },
	list,
);
