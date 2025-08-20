import mysql  from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const TRANSIENT = new Set(["ETIMEDOUT","ECONNRESET","PROTOCOL_CONNECTION_LOST","EPIPE"]);
let instance = null;

class DbService {
  constructor() {
    this._pool = mysql.createPool({
      host:     process.env.DB_HOST,
      user:     process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port:     Number(process.env.DB_PORT) || 3306,
      connectionLimit: Number(process.env.DB_POOL_LIMIT) || 10,
      waitForConnections: true,
      connectTimeout: 20000,
      acquireTimeout: 20000,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
      maxIdle: 2,
      idleTimeout: 60000
    });

    this._keepAlive = setInterval(async () => {
      try {
        const c = await this._pool.getConnection();
        await c.ping();
        c.release();
      } catch (e) {
        console.warn("mysql keepalive:", e.code || e.message);
      }
    }, 120000).unref?.();
  }

  static getInstance() {
    if (!instance) instance = new DbService();
    return instance;
  }
  get pool() { return this._pool; }

  async query(sql, params = []) {
    try {
      const [rows] = await this._pool.query(sql, params);
      return rows;
    } catch (err) {
      if (TRANSIENT.has(err.code)) {
        try {
          const c = await this._pool.getConnection();
          await c.ping().catch(()=>{});
          c.release();
        } catch{}
        const [rows] = await this._pool.query(sql, params);
        return rows;
      }
      console.error("Error en consulta:", err);
      throw err;
    }
  }

  async withTransaction(workFn) {
    const conn = await this._pool.getConnection();
    try {
      await conn.beginTransaction();
      const res = await workFn(conn);
      await conn.commit();
      return res;
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }

  async close() {
    clearInterval(this._keepAlive);
    await this._pool.end();
  }
}
export default DbService;
