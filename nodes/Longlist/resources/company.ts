import type { INodeProperties } from 'n8n-workflow';
import {
	addTags,
	body,
	many,
	owner,
	pageOfData,
	query,
	recordId,
	removeTags,
	tags,
} from './shared';

const resource = ['company'];
const path = '=/companies/{{ toPathSegment($parameter.companyId) }}/';

const statuses = [
	{ name: 'Prospect', value: 'prospect' },
	{ name: 'Client', value: 'client' },
	{ name: 'Past Client', value: 'past' },
];

const details: INodeProperties[] = [
	body('website', 'Website', { placeholder: 'https://example.com' }),
	body('status', 'Status', { type: 'options', options: statuses, default: 'prospect' }),
	body('industry', 'Industry'),
	body('linkedin_url', 'LinkedIn URL', { placeholder: 'https://www.linkedin.com/company/…' }),
	body('address', 'Address'),
	body('do_not_contact', 'Do Not Contact', {
		type: 'boolean',
		default: false,
		description: 'Whether to keep the company out of outreach',
	}),
	owner,
];

export const companyDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource } },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a company',
				description: 'Create a company',
				routing: { request: { method: 'POST', url: '/companies/' } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a company',
				description: 'Get a company by ID',
				routing: { request: { method: 'GET', url: path } },
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many companies',
				description: 'List or search companies',
				routing: { request: { method: 'GET', url: '/companies/' }, output: pageOfData },
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a company',
				description: 'Change the fields given and leave the rest',
				routing: { request: { method: 'PATCH', url: path } },
			},
		],
		default: 'create',
	},
	recordId({ resource, operation: ['get', 'update'] }, 'companyId', 'Company ID', 'CMP-123'),
	body('name', 'Name', {
		required: true,
		displayOptions: { show: { resource, operation: ['create'] } },
	}),
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource, operation: ['create'] } },
		options: [...details, tags],
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource, operation: ['update'] } },
		options: [body('name', 'Name'), ...details, addTags, removeTags],
	},
	...many({ resource, operation: ['getAll'] }, [
		query('q', 'Name', 'Companies whose name contains this'),
		query('domain', 'Domain', "Companies with this website's domain, like example.com"),
		{
			displayName: 'Status',
			name: 'status',
			type: 'options',
			options: statuses,
			default: 'client',
			routing: { send: { type: 'query', property: 'status' } },
		},
	]),
];
