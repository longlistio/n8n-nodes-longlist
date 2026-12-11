# Longlist for n8n

The official [n8n](https://n8n.io/) node for [Longlist](https://longlist.io), the CRM and ATS for recruitment agencies and staffing firms. Use it to create and update candidates, contacts and companies, move candidates through job pipelines and add notes from your n8n workflows.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

In n8n, open the nodes panel, search for **Longlist** and install the verified node. On a self-hosted n8n you can also install `@longlistio/n8n-nodes-longlist` under Settings, Community Nodes, as the [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/) describes.

## Operations

- **Candidate**: create, get, get many (filter by email, name, created or updated after), update.
- **Contact**: create, get, get many (filter by email, name, company, created or updated after), update.
- **Company**: create, get, get many (filter by name, domain, status, created or updated after), update.
- **Job**: get, get many (filter by title, company, status, created or updated after), add a candidate to a job, move a candidate to a stage.
- **Note**: add a note to a candidate, contact, company, job or opportunity.

Records are identified by the IDs Longlist shows, like `CND-123` for a candidate, `CON-45` for a contact, `CMP-6` for a company and `JOB-78` for a job. Updates change only the fields you give.

## Credentials

You need a Longlist account and an API key:

1. In Longlist, go to Settings, My integrations, and make a personal API key with write access (read only is enough if the workflow only looks things up).
2. In n8n, create a **Longlist API** credential and paste the key.

n8n checks the key against the API when you save the credential. What the node can see and change follows the key's access and, for a personal key, its owner's permissions.

## Compatibility

Needs n8n 2.46.1 or later.

## Usage

- **Stages** are given by name (like `Interview`) or by key. Leave the stage empty when adding a candidate to put them in the pipeline's first stage.
- **Tags** are comma-separated. On updates, use Add Tags and Remove Tags to change some without replacing the rest.
- **Emails and phones** on updates are comma-separated and replace the record's current ones.
- **Get Many** returns up to the limit you set, or every match with Return All.
- Creating a candidate whose email or LinkedIn profile is already in Longlist fails with the existing candidate's ID, so you can update that one instead.

An example workflow: when a form is submitted, find the candidate by email with **Candidate: Get Many**, create them if there's none, add them to a job with **Job: Add Candidate**, and record the source with **Note: Create**.

## Resources

- [Longlist API documentation](https://api.longlist.io/docs)
- [Longlist and n8n](https://longlist.io/integrations/n8n)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

See [CHANGELOG.md](CHANGELOG.md).
