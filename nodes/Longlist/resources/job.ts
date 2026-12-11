import type { INodeProperties } from 'n8n-workflow';
import { body, many, pageOfData, query, recordId } from './shared';

const resource = ['job'];
const onJob = ['addCandidate', 'moveCandidate'];
const card = '=/jobs/{{ toPathSegment($parameter.jobId) }}/candidates/';

export const jobDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource } },
		options: [
			{
				name: 'Add Candidate',
				value: 'addCandidate',
				action: 'Add a candidate to a job',
				description: "Add a candidate to a job's pipeline",
				routing: { request: { method: 'POST', url: card } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a job',
				description: 'Get a job by ID',
				routing: {
					request: { method: 'GET', url: '=/jobs/{{ toPathSegment($parameter.jobId) }}/' },
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many jobs',
				description: 'List or search jobs',
				routing: { request: { method: 'GET', url: '/jobs/' }, output: pageOfData },
			},
			{
				name: 'Move Candidate',
				value: 'moveCandidate',
				action: 'Move a candidate to a stage',
				description: "Move a candidate to another stage of a job's pipeline",
				routing: {
					request: {
						method: 'PATCH',
						url: '=/jobs/{{ toPathSegment($parameter.jobId) }}/candidates/{{ toPathSegment($parameter.candidateId) }}/',
					},
				},
			},
		],
		default: 'addCandidate',
	},
	recordId({ resource, operation: ['get', ...onJob] }, 'jobId', 'Job ID', 'JOB-123'),
	body('candidate', 'Candidate ID', {
		required: true,
		placeholder: 'CND-123',
		displayOptions: { show: { resource, operation: ['addCandidate'] } },
	}),
	recordId({ resource, operation: ['moveCandidate'] }, 'candidateId', 'Candidate ID', 'CND-123'),
	body('stage', 'Stage', {
		description: "The stage's name or key; leave empty for the pipeline's first stage",
		displayOptions: { show: { resource, operation: ['addCandidate'] } },
	}),
	body('stage', 'Stage', {
		required: true,
		description: "The stage's name or key, like Interview",
		displayOptions: { show: { resource, operation: ['moveCandidate'] } },
	}),
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource, operation: ['moveCandidate'] } },
		options: [
			body('archive_reason', 'Archive Reason', {
				description: 'Why they were archived, when the stage is an archived one',
			}),
		],
	},
	...many({ resource, operation: ['getAll'] }, [
		query('q', 'Title', 'Jobs whose title contains this'),
		query('company', 'Company ID', 'Jobs at this company, like CMP-123'),
		{
			displayName: 'Status',
			name: 'status',
			type: 'options',
			options: [
				{ name: 'Active', value: 'active' },
				{ name: 'On Hold', value: 'on_hold' },
				{ name: 'Closed', value: 'closed' },
				{ name: 'Filled', value: 'filled' },
			],
			default: 'active',
			routing: { send: { type: 'query', property: 'status' } },
		},
	]),
];
