import { getMysqlConnection } from '../../database/mysql.connection';

export default class MysqlProductsRepository {
  async findAll() {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM products');
    return rows;
  }

  async findById(id) {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  }

  async create(data) {
    const connection = await getMysqlConnection();
    const [result] = await connection.execute(
      'INSERT INTO products (product_code, product_name, description, standard_cost, list_price, category) VALUES (?, ?, ?, ?, ?, ?)',
      [data.product_code, data.product_name, data.description, data.standard_cost, data.list_price, data.category]
    );
    return { id: result.insertId, ...data };
  }

  async update(id, data) {
    const connection = await getMysqlConnection();
    await connection.execute(
      'UPDATE products SET product_code = ?, product_name = ?, description = ?, standard_cost = ?, list_price = ?, category = ? WHERE id = ?',
      [data.product_code, data.product_name, data.description, data.standard_cost, data.list_price, data.category, id]
    );
    return { id, ...data };
  }

  async delete(id) {
    const connection = await getMysqlConnection();
    await connection.execute('DELETE FROM products WHERE id = ?', [id]);
    return true;
  }
}
