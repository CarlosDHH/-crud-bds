import { MongoClient } from 'mongodb';
import { databaseConfig } from '../config/database.config';

let client;
let db;

export const getMongodbConnection = async () => {
  if (!client) {
    client = new MongoClient(databaseConfig.mongodb.uri);
    await client.connect();
    db = client.db();
  }
  return db;
};
