import pg from "pg";
import "dotenv/config"; 

const client = new pg.Client(process.env.DATABASE_URL);

export default client;