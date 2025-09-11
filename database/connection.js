import { configDotenv } from "dotenv";
import pg from "pg";

const { Client } = pg;

configDotenv();

const database = new Client({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE,
});

async function testConnectionAndLog() {
  try {
    database.connect();
    const currentDatabase = await database.query("SELECT current_database()");
    const now = await database.query("SELECT NOW()");
    const databaseName = currentDatabase.rows[0].current_database;
    const time = now.rows[0].now;
    console.log(`Connected to database ${databaseName} on ${time}`);
    // create user table
    // create todo table
  } catch (error) {
    console.error("Error connect to database.", error);
  }
}

testConnectionAndLog();
