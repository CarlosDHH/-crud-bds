import { ObjectId } from 'mongodb';
import { getMongodbConnection } from '../../database/mongodb.connection';

export default class MongodbCustomersRepository {
  async findAll() {
    const db = await getMongodbConnection();
    return await db.collection('customers').find({}).toArray();
  }

  async findById(id) {
    const db = await getMongodbConnection();
    return await db.collection('customers').findOne({ _id: new ObjectId(id) });
  }

  async create(data) {
    const db = await getMongodbConnection();
    const result = await db.collection('customers').insertOne(data);
    return { id: result.insertedId, ...data };
  }

  async update(id, data) {
    const db = await getMongodbConnection();
    await db.collection('customers').updateOne({ _id: new ObjectId(id) }, { $set: data });
    return { id, ...data };
  }

  async delete(id) {
    const db = await getMongodbConnection();
    await db.collection('customers').deleteOne({ _id: new ObjectId(id) });
    return true;
  }
}
