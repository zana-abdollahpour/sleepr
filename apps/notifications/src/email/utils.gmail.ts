import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';

export async function getAccessToken(config: ConfigService): Promise<string> {
  const oAuth2Client = new OAuth2Client(
    config.get('GOOGLE_OAUTH_CLIENT_ID'),
    config.get('GOOGLE_OAUTH_CLIENT_SECRET'),
  );
  oAuth2Client.setCredentials({
    refresh_token: config.get('GOOGLE_OAUTH_REFRESH_TOKEN'),
  });
  const { token } = await oAuth2Client.getAccessToken();
  return token!;
}
