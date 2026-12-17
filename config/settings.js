// DEMO ONLY - fake hardcoded credentials for Snyk secrets/SAST findings.
// None of these values are real.
module.exports = {
  jwtSecret: 'goof-demo-jwt-secret-do-not-use',
  db: {
    user: 'admin',
    password: 'P@ssw0rd-goof-demo'
  },
  aws: {
    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'
  }
};
