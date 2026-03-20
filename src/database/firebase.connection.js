import admin from 'firebase-admin';
import { databaseConfig } from '../config/database.config';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(databaseConfig.firebase),
  });
}

const db = admin.firestore();

export const getFirebaseConnection = () => {
  return db;
};
