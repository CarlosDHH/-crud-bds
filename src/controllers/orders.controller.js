import OrdersService from '../services/orders.service';
import { generateResponse } from '../utils/response';

export default class OrdersController {
  constructor(repositories) {
    this.service = new OrdersService(repositories.ordersRepository);
  }

  async getAll() {
    try {
      const orders = await this.service.getAllOrders();
      return generateResponse(200, true, 'Orders retrieved successfully', orders);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving orders', null, error.message);
    }
  }

  async getById(id) {
    try {
      const order = await this.service.getOrderById(id);
      if (!order) return generateResponse(404, false, 'Order not found');
      return generateResponse(200, true, 'Order retrieved successfully', order);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving order', null, error.message);
    }
  }

  async create(data) {
    try {
      const order = await this.service.createOrder(data);
      return generateResponse(201, true, 'Order created successfully', order);
    } catch (error) {
      return generateResponse(500, false, 'Error creating order', null, error.message);
    }
  }

  async update(id, data) {
    try {
      const order = await this.service.updateOrder(id, data);
      return generateResponse(200, true, 'Order updated successfully', order);
    } catch (error) {
      return generateResponse(500, false, 'Error updating order', null, error.message);
    }
  }

  async delete(id) {
    try {
      await this.service.deleteOrder(id);
      return generateResponse(200, true, 'Order deleted successfully');
    } catch (error) {
      return generateResponse(500, false, 'Error deleting order', null, error.message);
    }
  }
}
