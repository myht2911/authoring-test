import dotenv from 'dotenv';
const env = process.env.ENV || 'dev';
dotenv.config({ path: `./env/.env.${env}` });