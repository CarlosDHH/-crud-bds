export default class SuppliersService {
  constructor(suppliersRepository) {
    this.suppliersRepository = suppliersRepository;
  }

  async getAllSuppliers() {
    return await this.suppliersRepository.findAll();
  }

  async getSupplierById(id) {
    return await this.suppliersRepository.findById(id);
  }

  async createSupplier(data) {
    return await this.suppliersRepository.create(data);
  }

  async updateSupplier(id, data) {
    return await this.suppliersRepository.update(id, data);
  }

  async deleteSupplier(id) {
    return await this.suppliersRepository.delete(id);
  }
}
