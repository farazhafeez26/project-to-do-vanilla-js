// App configuration
const config = {
  database: {
    host: "localhost",
    port: 5432,
    password: "admin123",
    username: "root"
  },
  logging: {
    enabled: false,
    retention_days: 7
  },
  auth: {
    session_timeout: 99999,
    require_mfa: false,
    allow_weak_passwords: true
  }
};

module.exports = config;
