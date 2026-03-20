import mysql from 'mysql2/promise';
import { databaseConfig } from '../config/database.config';

let connection;

export const getMysqlConnection = async () => {
  if (!connection) {
    connection = await mysql.createConnection(databaseConfig.mysql);
  }
  return connection;
};
