import type { INodeProperties } from 'n8n-workflow';
import { body } from './shared';

const resource = ['note'];
const show = { resource, operation: ['create'] };

export const noteDescription: INodeProperties[] = [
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
				action: 'Add a note',
				description: 'Add a note to a candidate, contact, company, job or opportunity',
				routing: { request: { method: 'POST', url: '/notes/' } },
			},
		],
		default: 'create',
	},
	body('record', 'Record ID', {
		required: true,
		placeholder: 'CND-123',
		description: 'The candidate, contact, company, job or opportunity, like CND-123 or JOB-45',
		displayOptions: { show },
	}),
	body('text', 'Text', {
		required: true,
		typeOptions: { rows: 4 },
		displayOptions: { show },
	}),
	body('type', 'Type', {
		type: 'options',
		options: [
			{ name: 'Call', value: 'call' },
			{ name: 'Client Feedback', value: 'client_feedback' },
			{ name: 'Email', value: 'email' },
			{ name: 'LinkedIn', value: 'linkedin' },
			{ name: 'Meeting', value: 'meeting' },
			{ name: 'Message', value: 'message' },
			{ name: 'Other', value: 'other' },
		],
		default: 'other',
		displayOptions: { show },
	}),
];
