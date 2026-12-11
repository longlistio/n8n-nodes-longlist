import {
	NodeApiError,
	type IExecuteSingleFunctions,
	type IN8nHttpFullResponse,
	type INodeExecutionData,
	type JsonObject,
} from 'n8n-workflow';

type Failure = {
	detail?: string;
	errors?: Record<string, unknown> | null;
	existing?: string;
};

function said(message: unknown) {
	return typeof message === 'string' ? message : JSON.stringify(message);
}

export async function failOnApiError(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (response.statusCode < 400) {
		return items;
	}
	const body = (response.body ?? {}) as Failure;
	const problems = Object.entries(body.errors ?? {})
		.filter(([field]) => field !== 'existing')
		.map(([field, message]) => `${field}: ${said(message)}`);
	if (body.existing) {
		problems.push(`Existing record: ${body.existing}`);
	}
	throw new NodeApiError(this.getNode(), body as JsonObject, {
		message: body.detail ?? `Longlist answered with status ${response.statusCode}`,
		description: problems.join('\n') || undefined,
		httpCode: String(response.statusCode),
	});
}
