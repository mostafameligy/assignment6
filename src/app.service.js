import { connection } from "./database/connection.js";

const db = (await connection())
  .connect()
  .then(console.log("database connected"))
  .catch((err) => {
    console.log(err);
  });

export const connectDB = async (quary) => {
  return (await connection()).execute(quary);
};
