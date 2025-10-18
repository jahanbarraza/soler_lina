module.exports = ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'adminjwtsecret_123'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'apitokensalt_123'),
  },
});
