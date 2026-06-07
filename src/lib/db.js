import sql from "mssql";

export const sqlConfig = {
  user: process.env.MSSQL_USER,
  password: process.env.MSSQL_PASSWORD,
  server: process.env.MSSQL_SERVER,
  database: process.env.MSSQL_DATABASE,
  port: process.env.MSSQL_PORT ? Number(process.env.MSSQL_PORT) : 1433,
  options: {
    encrypt: String(process.env.MSSQL_ENCRYPT) === "true",
    trustServerCertificate:
      String(process.env.MSSQL_TRUST_SERVER_CERTIFICATE) === "true",
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let _poolPromise;

/**
 * استفاده بهینه از Pool در Next.js (در dev/refresh)
 */
export function getPool() {
  if (!_poolPromise) {
    _poolPromise = sql.connect(sqlConfig);
  }
  return _poolPromise;
}

export async function connectDB() {
  return getPool();
}

export { sql };
