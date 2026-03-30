import {config } from "dotenv";

config();

export default {
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "test",
    port: process.env.DB_PORT || 3306,
}

console.log(process.env.DB_NAME)