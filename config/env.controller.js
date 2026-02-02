import dotenv from "dotenv";
dotenv.config({ path: "./config/.env" });

export const globalPort = process.env.PORT;
export const databaseHost = process.env.DATABASE_HOST;
export const xampPort = process.env.DATABASE_PORT;
export const databaseName = process.env.DATABASE_NAME;
export const databasePassword = process.env.DATABASE_PASSWORD;
export const databaseUser = process.env.DATABASE_USER;
