export default class CustomersService {
  constructor(customersRepository) {
    this.customersRepository = customersRepository;
  }

  async getAllCustomers() {
    return await this.customersRepository.findAll();
  }

  async getCustomerById(id) {
    return await this.customersRepository.findById(id);
  }

  async createCustomer(data) {
    // Business logic could go here
    return await this.customersRepository.create(data);
  }

  async updateCustomer(id, data) {
    return await this.customersRepository.update(id, data);
  }

  async deleteCustomer(id) {
    return await this.customersRepository.delete(id);
  }
}
