export default class OrdersService {
  constructor(ordersRepository) {
    this.ordersRepository = ordersRepository;
  }

  async getAllOrders() {
    return await this.ordersRepository.findAll();
  }

  async getOrderById(id) {
    return await this.ordersRepository.findById(id);
  }

  async createOrder(data) {
    return await this.ordersRepository.create(data);
  }

  async updateOrder(id, data) {
    return await this.ordersRepository.update(id, data);
  }

  async deleteOrder(id) {
    return await this.ordersRepository.delete(id);
  }
}
