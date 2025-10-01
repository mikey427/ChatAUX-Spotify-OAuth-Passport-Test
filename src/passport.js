
const passport = require('passport');
const SpotifyStrategy = require('passport-spotify').Strategy;

passport.use(
  new SpotifyStrategy(
    {
      clientID: process.env.SPOTIFY_CLIENT_ID,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
      callbackURL: 'http://127.0.0.1:3000/auth/spotify/callback'
      //127.0.0.1:3000/auth/spotify/callback'
    },
    function(accessToken, refreshToken, expires_in, profile, done) {
        console.log('accessToken:', accessToken);
        console.log('refreshToken:', refreshToken);
        console.log('expires_in:', expires_in);
        console.log('profile:', profile);
        
        return done(null, profile);
    }
  )
);