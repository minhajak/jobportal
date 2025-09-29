import { google } from 'googleapis';
import { getEnvVariable } from '../utils/helpers';


export const oauth2Client = new google.auth.OAuth2(
    getEnvVariable('CLIENT_ID'),
    getEnvVariable('CLIENT_SECRET'),
    'http://localhost:3000/api/auth/google'
);
const scopes = [
  'https://www.googleapis.com/auth/blogger',
  'https://www.googleapis.com/auth/calendar'
];

const url = oauth2Client.generateAuthUrl({
  // 'online' (default) or 'offline' (gets refresh_token)
  access_type: 'offline',

  // If you only need one scope, you can pass it as a string
  scope: scopes
});