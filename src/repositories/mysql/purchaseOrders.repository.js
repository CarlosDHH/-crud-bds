import { getMysqlConnection } from '../../database/mysql.connection';

export default class MysqlPurchaseOrdersRepository {
  async findAll() {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM purchase_orders');
    return rows;
  }

  async findById(id) {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM purchase_orders WHERE id = ?', [id]);
    return rows[0];
  }

  async create(data) {
    const connection = await getMysqlConnection();
    const [result] = await connection.execute(
      'INSERT INTO purchase_orders (supplier_id, created_by, submitted_date, creation_date, status_id, expected_date, shipping_fee, taxes, payment_date, payment_amount, payment_method, notes, approved_by, approved_date, submitted_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [data.supplier_id, data.created_by, data.submitted_date, data.creation_date, data.status_id, data.expected_date, data.shipping_fee, data.taxes, data.payment_date, data.payment_amount, data.payment_method, data.notes, data.approved_by, data.approved_date, data.submitted_by]
    );
    return { id: result.insertId, ...data };
  }

  async update(id, data) {
    const connection = await getMysqlConnection();
    await connection.execute(
      'UPDATE purchase_orders SET supplier_id = ?, created_by = ?, submitted_date = ?, creation_date = ?, status_id = ?, expected_date = ?, shipping_fee = ?, taxes = ?, payment_date = ?, payment_amount = ?, payment_method = ?, notes = ?, approved_by = ?, approved_date = ?, submitted_by = ? WHERE id = ?',
      [data.supplier_id, data.created_by, data.submitted_date, data.creation_date, data.status_id, data.expected_date, data.shipping_fee, data.taxes, data.payment_date, data.payment_amount, data.payment_method, data.notes, data.approved_by, data.approved_date, data.submitted_by, id]
    );
    return { id, ...data };
  }

  async delete(id) {
    const connection = await getMysqlConnection();
    await connection.execute('DELETE FROM purchase_orders WHERE id = ?', [id]);
    return true;
  }
}
