import SuppliersService from '../services/suppliers.service';
import { generateResponse } from '../utils/response';

export default class SuppliersController {
  constructor(repositories) {
    this.service = new SuppliersService(repositories.suppliersRepository);
  }

  async getAll() {
    try {
      const suppliers = await this.service.getAllSuppliers();
      return generateResponse(200, true, 'Suppliers retrieved successfully', suppliers);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving suppliers', null, error.message);
    }
  }

  async getById(id) {
    try {
      if (!id) return generateResponse(400, false, 'Supplier ID is required');
      const supplier = await this.service.getSupplierById(id);
      if (!supplier) return generateResponse(404, false, 'Supplier not found');
      return generateResponse(200, true, 'Supplier retrieved successfully', supplier);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving supplier', null, error.message);
    }
  }

  async create(data) {
    try {
      if (!data) return generateResponse(400, false, 'Supplier data is required');
      const supplier = await this.service.createSupplier(data);
      return generateResponse(201, true, 'Supplier created successfully', supplier);
    } catch (error) {
      return generateResponse(500, false, 'Error creating supplier', null, error.message);
    }
  }

  async update(id, data) {
    try {
      if (!id) return generateResponse(400, false, 'Supplier ID is required');
      const supplier = await this.service.updateSupplier(id, data);
      return generateResponse(200, true, 'Supplier updated successfully', supplier);
    } catch (error) {
      return generateResponse(500, false, 'Error updating supplier', null, error.message);
    }
  }

  async delete(id) {
    try {
      if (!id) return generateResponse(400, false, 'Supplier ID is required');
      await this.service.deleteSupplier(id);
      return generateResponse(200, true, 'Supplier deleted successfully');
    } catch (error) {
      return generateResponse(500, false, 'Error deleting supplier', null, error.message);
    }
  }
}
