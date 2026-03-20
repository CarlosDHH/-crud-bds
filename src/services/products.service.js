export default class ProductsService {
  constructor(productsRepository) {
    this.productsRepository = productsRepository;
  }

  async getAllProducts() {
    return await this.productsRepository.findAll();
  }

  async getProductById(id) {
    return await this.productsRepository.findById(id);
  }

  async createProduct(data) {
    return await this.productsRepository.create(data);
  }

  async updateProduct(id, data) {
    return await this.productsRepository.update(id, data);
  }

  async deleteProduct(id) {
    return await this.productsRepository.delete(id);
  }
}
