import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { OAuthUser } from '../types/user';
import { envConfig } from './env';

passport.use(
  new GoogleStrategy(
    {
      ...envConfig.oauth.google,
      callbackURL: '/auth/google/callback',
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        // Find or create user in database
        console.log('Access token', _accessToken);
        console.log('Refresh token', _refreshToken);

        const user = {
          id: profile.id,
          displayName: profile.displayName,
          email: profile.emails?.[0]?.value,
          provider: 'google',
        };

        return done(null, user);
      } catch (error) {
        return done(error as Error);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user: OAuthUser, done) => {
  done(null, user);
});

export default passport;
