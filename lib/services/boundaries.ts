/**
 * Integration boundary.
 * These notes describe the proposed architecture. None of these services are connected.
 * Do not put credentials in frontend code. Do not call private AWS APIs from the browser.
 * Server-side environment variables, when a backend exists, belong on the server only.
 *
 * Proposed mapping, not evidence that the services are configured:
 * - Amazon Cognito: authentication, behind a server session
 * - Amazon S3: document storage, written by the server
 * - Amazon Textract: extraction, invoked by the server
 * - AWS Lambda: document pipeline
 * - Amazon RDS: structured transactions and customer records
 * - Amazon Bedrock: explanations and conversation, after the calculation engine has the totals
 * - AWS KMS: encryption keys, server-side
 * - Amazon CloudWatch: monitoring
 * - AWS Amplify: a possible host, not required by this frontend
 *
 * Pipeline that must stay intact:
 * documents → extraction → classification and validation → structured records
 * → deterministic calculation → explanations and risks → dashboard and reports
 */

export const integrationStatus = {
  auth: "demo-browser-session",
  documents: "not-uploaded",
  extraction: "not-connected",
  advisor: "scripted-sample",
  payments: "not-connected",
  experts: "not-connected",
} as const;
