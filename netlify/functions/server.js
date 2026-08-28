process.env.SERVERLESS = '1';

const serverless = require('serverless-http');
const app = require('../../server');

exports.handler = serverless(app);
