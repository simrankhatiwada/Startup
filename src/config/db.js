const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({ // Create a new PostgreSQL connection pool
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// console.log(process.env.DB_HOST, process.env.DB_PORT, process.env.DB_NAME);

const connectDB = async () => {
    try {
        const client = await pool.connect(); // pool.connect() returns a client from the pool, which can be used to execute queries

        console.log("PostgreSQL Connected Successfully!");

        client.release(); // release the client back to the pool after use

    } catch (error) {
        console.log("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = { pool, connectDB };