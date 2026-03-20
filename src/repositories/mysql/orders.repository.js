import { getMysqlConnection } from '../../database/mysql.connection';

export default class MysqlOrdersRepository {
  async findAll() {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM orders');
    return rows;
  }

  async findById(id) {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM orders WHERE id = ?', [id]);
    return rows[0];
  }

  async create(data) {
    const connection = await getMysqlConnection();
    const [result] = await connection.execute(
      'INSERT INTO orders (employee_id, customer_id, order_date, ship_name, ship_address, ship_city) VALUES (?, ?, ?, ?, ?, ?)',
      [data.employee_id, data.customer_id, data.order_date, data.ship_name, data.ship_address, data.ship_city]
    );
    return { id: result.insertId, ...data };
  }

  async update(id, data) {
    const connection = await getMysqlConnection();
    await connection.execute(
      'UPDATE orders SET ship_name = ?, ship_address = ?, ship_city = ? WHERE id = ?',
      [data.ship_name, data.ship_address, data.ship_city, id]
    );
    return { id, ...data };
  }

  async delete(id) {
    const connection = await getMysqlConnection();
    await connection.execute('DELETE FROM orders WHERE id = ?', [id]);
    return true;
  }
}
