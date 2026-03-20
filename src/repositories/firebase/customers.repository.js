import { getFirebaseConnection } from '../../database/firebase.connection';

export default class FirebaseCustomersRepository {
  constructor() {
    this.collection = 'customers';
  }

  async findAll() {
    const db = getFirebaseConnection();
    const snapshot = await db.collection(this.collection).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async findById(id) {
    const db = getFirebaseConnection();
    const doc = await db.collection(this.collection).doc(id).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  }

  async create(data) {
    const db = getFirebaseConnection();
    const docRef = await db.collection(this.collection).add(data);
    return { id: docRef.id, ...data };
  }

  async update(id, data) {
    const db = getFirebaseConnection();
    await db.collection(this.collection).doc(id).update(data);
    return { id, ...data };
  }

  async delete(id) {
    const db = getFirebaseConnection();
    await db.collection(this.collection).doc(id).delete();
    return true;
  }
}
