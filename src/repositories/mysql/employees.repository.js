import { getMysqlConnection } from '../../database/mysql.connection';

export default class MysqlEmployeesRepository {
  async findAll() {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM employees');
    return rows;
  }

  async findById(id) {
    const connection = await getMysqlConnection();
    const [rows] = await connection.execute('SELECT * FROM employees WHERE id = ?', [id]);
    return rows[0];
  }

  async create(data) {
    const connection = await getMysqlConnection();
    const [result] = await connection.execute(
      'INSERT INTO employees (company, last_name, first_name, email_address, job_title, business_phone, home_phone, mobile_phone, fax_number, address, city, state_province, zip_postal_code, country_region, web_page, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [data.company, data.last_name, data.first_name, data.email_address, data.job_title, data.business_phone, data.home_phone, data.mobile_phone, data.fax_number, data.address, data.city, data.state_province, data.zip_postal_code, data.country_region, data.web_page, data.notes]
    );
    return { id: result.insertId, ...data };
  }

  async update(id, data) {
    const connection = await getMysqlConnection();
    await connection.execute(
      'UPDATE employees SET company = ?, last_name = ?, first_name = ?, email_address = ?, job_title = ?, business_phone = ?, home_phone = ?, mobile_phone = ?, fax_number = ?, address = ?, city = ?, state_province = ?, zip_postal_code = ?, country_region = ?, web_page = ?, notes = ? WHERE id = ?',
      [data.company, data.last_name, data.first_name, data.email_address, data.job_title, data.business_phone, data.home_phone, data.mobile_phone, data.fax_number, data.address, data.city, data.state_province, data.zip_postal_code, data.country_region, data.web_page, data.notes, id]
    );
    return { id, ...data };
  }

  async delete(id) {
    const connection = await getMysqlConnection();
    await connection.execute('DELETE FROM employees WHERE id = ?', [id]);
    return true;
  }
}
