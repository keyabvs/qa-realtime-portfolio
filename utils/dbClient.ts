import mysql, { Pool, RowDataPacket } from 'mysql2/promise';
import * as dotenv from 'dotenv';

dotenv.config();

class DatabaseClient {
  private pool: Pool;

  constructor() {
    this.pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3308,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'opencart_fresh',
      waitForConnections: true,
      connectionLimit: 5,
    });
  }

  /**
   * Executes a parameterized SELECT query and returns typed rows
   */
  async query<T extends RowDataPacket[]>(sql: string, params: any[] = []): Promise<T> {
    const [rows] = await this.pool.execute<T>(sql, params);
    return rows;
  }

  /**
   * Helper to fetch a single record (e.g., verifying user or order in DB)
   */
  async getSingleRow<T extends RowDataPacket>(sql: string, params: any[] = []): Promise<T | null> {
    const rows = await this.query<T[]>(sql, params);
    return rows.length > 0 ? rows[0] : null;
  }

  /**
   * Closes pool cleanly after test suite finishes
   */
  async close(): Promise<void> {
    await this.pool.end();
  }
}

export const db = new DatabaseClient();