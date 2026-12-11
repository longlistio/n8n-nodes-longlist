import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { failOnApiError } from './errors';
import { candidateDescription } from './resources/candidate';
import { companyDescription } from './resources/company';
import { contactDescription } from './resources/contact';
import { jobDescription } from './resources/job';
import { noteDescription } from './resources/note';

export class Longlist implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Longlist',
		name: 'longlist',
		icon: { light: 'file:longlist.svg', dark: 'file:longlist.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Work with candidates, contacts, companies and jobs in Longlist',
		defaults: { name: 'Longlist' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'longlistApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.longlist.io/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			ignoreHttpStatusErrors: true,
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Candidate', value: 'candidate' },
					{ name: 'Company', value: 'company' },
					{ name: 'Contact', value: 'contact' },
					{ name: 'Job', value: 'job' },
					{ name: 'Note', value: 'note' },
				],
				default: 'candidate',
				routing: { output: { postReceive: [failOnApiError] } },
			},
			...candidateDescription,
			...contactDescription,
			...companyDescription,
			...jobDescription,
			...noteDescription,
		],
	};
}
