import ProductsService from '../services/products.service';
import { generateResponse } from '../utils/response';

export default class ProductsController {
  constructor(repositories) {
    this.service = new ProductsService(repositories.productsRepository);
  }

  async getAll() {
    try {
      const products = await this.service.getAllProducts();
      return generateResponse(200, true, 'Products retrieved successfully', products);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving products', null, error.message);
    }
  }

  async getById(id) {
    try {
      if (!id) return generateResponse(400, false, 'Product ID is required');
      const product = await this.service.getProductById(id);
      if (!product) return generateResponse(404, false, 'Product not found');
      return generateResponse(200, true, 'Product retrieved successfully', product);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving product', null, error.message);
    }
  }

  async create(data) {
    try {
      if (!data) return generateResponse(400, false, 'Product data is required');
      const product = await this.service.createProduct(data);
      return generateResponse(201, true, 'Product created successfully', product);
    } catch (error) {
      return generateResponse(500, false, 'Error creating product', null, error.message);
    }
  }

  async update(id, data) {
    try {
      if (!id) return generateResponse(400, false, 'Product ID is required');
      const product = await this.service.updateProduct(id, data);
      return generateResponse(200, true, 'Product updated successfully', product);
    } catch (error) {
      return generateResponse(500, false, 'Error updating product', null, error.message);
    }
  }

  async delete(id) {
    try {
      if (!id) return generateResponse(400, false, 'Product ID is required');
      await this.service.deleteProduct(id);
      return generateResponse(200, true, 'Product deleted successfully');
    } catch (error) {
      return generateResponse(500, false, 'Error deleting product', null, error.message);
    }
  }
}
