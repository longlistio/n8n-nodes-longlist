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

const resource = ['candidate'];
const path = '=/candidates/{{ toPathSegment($parameter.candidateId) }}/';

const profile: INodeProperties[] = [
	body('linkedin_url', 'LinkedIn URL', { placeholder: 'https://www.linkedin.com/in/…' }),
	body('job_title', 'Job Title'),
	body('current_company', 'Current Company'),
	body('location', 'Location'),
	owner,
];

export const candidateDescription: INodeProperties[] = [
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
				action: 'Create a candidate',
				description: 'Create a candidate',
				routing: { request: { method: 'POST', url: '/candidates/' } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a candidate',
				description: 'Get a candidate by ID',
				routing: { request: { method: 'GET', url: path } },
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many candidates',
				description: 'List or search candidates',
				routing: { request: { method: 'GET', url: '/candidates/' }, output: pageOfData },
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a candidate',
				description: 'Change the fields given and leave the rest',
				routing: { request: { method: 'PATCH', url: path } },
			},
		],
		default: 'create',
	},
	recordId({ resource, operation: ['get', 'update'] }, 'candidateId', 'Candidate ID', 'CND-123'),
	body('first_name', 'First Name', {
		required: true,
		displayOptions: { show: { resource, operation: ['create'] } },
	}),
	body(
		'emails',
		'Email',
		{
			required: true,
			placeholder: 'name@example.com',
			displayOptions: { show: { resource, operation: ['create'] } },
		},
		one,
	),
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource, operation: ['create'] } },
		options: [body('last_name', 'Last Name'), body('phones', 'Phone', {}, one), ...profile, tags],
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource, operation: ['update'] } },
		options: [
			body('first_name', 'First Name'),
			body('last_name', 'Last Name'),
			body('emails', 'Emails', { description: 'Comma-separated; replaces their emails' }, list),
			body('phones', 'Phones', { description: 'Comma-separated; replaces their phones' }, list),
			...profile,
			addTags,
			removeTags,
		],
	},
	...many({ resource, operation: ['getAll'] }, [
		query('email', 'Email', 'Candidates with this email'),
		query('q', 'Name', 'Candidates whose first or last name contains this'),
	]),
];
