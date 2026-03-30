import mysql from "promise-mysql";
import config from "../config.js";

const getConnection = async () => {
  return await mysql.createConnection(config);
};

export default getConnection;
