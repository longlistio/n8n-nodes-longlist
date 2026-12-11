import type { INodeProperties } from 'n8n-workflow';
import {
	addTags,
	body,
	list,
	many,
	one,
	owner,
	pageOfData,
	query,
	recordId,
	removeTags,
	tags,
} from './shared';

const resource = ['contact'];
const path = '=/contacts/{{ toPathSegment($parameter.contactId) }}/';

const details: INodeProperties[] = [
	body('job_title', 'Job Title'),
	body('linkedin_url', 'LinkedIn URL', { placeholder: 'https://www.linkedin.com/in/…' }),
	body('location', 'Location'),
	owner,
];

export const contactDescription: INodeProperties[] = [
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
				action: 'Create a contact',
				description: 'Create a contact at a company',
				routing: { request: { method: 'POST', url: '/contacts/' } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a contact',
				description: 'Get a contact by ID',
				routing: { request: { method: 'GET', url: path } },
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many contacts',
				description: 'List or search contacts',
				routing: { request: { method: 'GET', url: '/contacts/' }, output: pageOfData },
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a contact',
				description: 'Change the fields given and leave the rest',
				routing: { request: { method: 'PATCH', url: path } },
			},
		],
		default: 'create',
	},
	recordId({ resource, operation: ['get', 'update'] }, 'contactId', 'Contact ID', 'CON-123'),
	body('company', 'Company ID', {
		required: true,
		placeholder: 'CMP-123',
		displayOptions: { show: { resource, operation: ['create'] } },
	}),
	body('first_name', 'First Name', {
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
		options: [
			body('last_name', 'Last Name'),
			body('emails', 'Email', { placeholder: 'name@example.com' }, one),
			body('phones', 'Phone', {}, one),
			...details,
			tags,
		],
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource, operation: ['update'] } },
		options: [
			body('company', 'Company ID', { placeholder: 'CMP-123' }),
			body('first_name', 'First Name'),
			body('last_name', 'Last Name'),
			body('emails', 'Emails', { description: 'Comma-separated; replaces their emails' }, list),
			body('phones', 'Phones', { description: 'Comma-separated; replaces their phones' }, list),
			...details,
			addTags,
			removeTags,
		],
	},
	...many({ resource, operation: ['getAll'] }, [
		query('email', 'Email', 'Contacts with this email'),
		query('q', 'Name', 'Contacts whose first or last name contains this'),
		query('company', 'Company ID', 'Contacts at this company, like CMP-123'),
	]),
];
