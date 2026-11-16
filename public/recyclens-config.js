// Replace these values in the production deployment artifact. Reverb secrets
// must remain on the Laravel server; the app key is safe to expose to clients.
window.__RECYCLENS_CONFIG__ = {
  apiUrl: '',
  reverb: {
    key: '',
    host: '',
    port: 443,
    scheme: 'https',
    authEndpoint: '',
  },
};
