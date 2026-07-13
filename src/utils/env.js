const dotenv = require('dotenv');
const path = require('path');

// Which environment are we targeting? Defaults to 'dev' if not explicitly set
// on the command line (e.g. ENV=staging npm test).
const environment = process.env.ENV || 'dev';

// Resolve to config/env/.env.<environment>, e.g. config/env/.env.staging
// __dirname here is src/utils, so we need TWO levels up to reach the project root.
const envFilePath = path.resolve(__dirname, '..', '..', 'config', 'env', `.env.${environment}`);

// Load the file's variables into process.env.
// If the file is missing, dotenv fails silently by design (result.error would be set) —
// we surface that explicitly instead of letting tests run against undefined config.
const result = dotenv.config({ path: envFilePath });

if (result.error) {
  throw new Error(
    `Could not load environment file at ${envFilePath}. ` +
    `Did you copy config/env/.env.example to config/env/.env.${environment}?`
  );
}

module.exports = {
  environment,
  baseURL: process.env.BASE_URL,
  apiBaseURL: process.env.API_BASE_URL,
  testUserEmail: process.env.TEST_USER_EMAIL,
  testUserPassword: process.env.TEST_USER_PASSWORD,
  headless: process.env.HEADLESS !== 'false', // defaults to true unless explicitly 'false'
  defaultTimeout: Number(process.env.DEFAULT_TIMEOUT) || 30000,
};