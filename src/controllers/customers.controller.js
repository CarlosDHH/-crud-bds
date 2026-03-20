import CustomersService from '../services/customers.service';
import { generateResponse } from '../utils/response';

export default class CustomersController {
  constructor(repositories) {
    this.service = new CustomersService(repositories.customersRepository);
  }

  async getAll() {
    try {
      const customers = await this.service.getAllCustomers();
      return generateResponse(200, true, 'Customers retrieved successfully', customers);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving customers', null, error.message);
    }
  }

  async getById(id) {
    try {
      if (!id) return generateResponse(400, false, 'Customer ID is required');
      const customer = await this.service.getCustomerById(id);
      if (!customer) return generateResponse(404, false, 'Customer not found');
      return generateResponse(200, true, 'Customer retrieved successfully', customer);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving customer', null, error.message);
    }
  }

  async create(data) {
    try {
      if (!data || Object.keys(data).length === 0) {
        return generateResponse(400, false, 'Customer data is required');
      }
      const customer = await this.service.createCustomer(data);
      return generateResponse(201, true, 'Customer created successfully', customer);
    } catch (error) {
      return generateResponse(500, false, 'Error creating customer', null, error.message);
    }
  }

  async update(id, data) {
    try {
      if (!id) return generateResponse(400, false, 'Customer ID is required');
      const customer = await this.service.updateCustomer(id, data);
      return generateResponse(200, true, 'Customer updated successfully', customer);
    } catch (error) {
      return generateResponse(500, false, 'Error updating customer', null, error.message);
    }
  }

  async delete(id) {
    try {
      if (!id) return generateResponse(400, false, 'Customer ID is required');
      await this.service.deleteCustomer(id);
      return generateResponse(200, true, 'Customer deleted successfully');
    } catch (error) {
      return generateResponse(500, false, 'Error deleting customer', null, error.message);
    }
  }
}
