# Longlist for n8n

The official [n8n](https://n8n.io/) node for [Longlist](https://longlist.io), the CRM and ATS for recruitment agencies and staffing firms. Use it in your workflows to create and update candidates, contacts and companies, move candidates through job pipelines and add notes.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Install `@longlistio/n8n-nodes-longlist` under Settings, Community Nodes, as n8n's [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/) describes. Once n8n has verified the node, you can also find it by searching for Longlist in the nodes panel, including on n8n Cloud.

## Operations

- Candidate: create, get, get many (filter by email, name, created or updated after), update.
- Contact: create, get, get many (filter by email, name, company, created or updated after), update.
- Company: create, get, get many (filter by name, domain, status, created or updated after), update.
- Job: get, get many (filter by title, company, status, created or updated after), add a candidate to a job, move a candidate to a stage.
- Note: add a note to a candidate, contact, company, job or opportunity.

Records use the IDs Longlist shows: `CND-123` for a candidate, `CON-45` for a contact, `CMP-6` for a company and `JOB-78` for a job. An update changes only the fields you give.

## Credentials

You need a Longlist account and an API key:

1. In Longlist, go to Settings, My integrations, and make a personal API key. Give it write access, or read-only access if the workflow only looks things up.
2. In n8n, create a Longlist API credential and paste the key.

n8n checks the key against the API when you save the credential. The node can see and change what the key's owner can, within the key's access.

## Compatibility

Needs n8n 2.46.1 or later.

## Usage

- Give a stage by its name, like `Interview`, or by its key. If you leave the stage empty when adding a candidate to a job, they go into the pipeline's first stage.
- Separate tags with commas. On updates, Add Tags and Remove Tags change some tags and keep the rest.
- On updates, emails and phones are comma-separated and replace the record's current ones.
- Get Many returns up to the limit you set, or every match when Return All is on.
- Creating a candidate whose email or LinkedIn profile is already in Longlist fails with the existing candidate's ID, so you can update that candidate instead.

For example, when a form is submitted, a workflow can look the candidate up by email with Candidate: Get Many, create them if there's no match, add them to a job with Job: Add Candidate, and record where they came from with Note: Create.

## Resources

- [Longlist API documentation](https://api.longlist.io/docs)
- [Longlist and n8n](https://longlist.io/integrations/n8n)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

See [CHANGELOG.md](CHANGELOG.md).
