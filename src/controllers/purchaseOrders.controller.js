import PurchaseOrdersService from '../services/purchaseOrders.service';
import { generateResponse } from '../utils/response';

export default class PurchaseOrdersController {
  constructor(repositories) {
    this.service = new PurchaseOrdersService(repositories.purchaseOrdersRepository);
  }

  async getAll() {
    try {
      const purchaseOrders = await this.service.getAllPurchaseOrders();
      return generateResponse(200, true, 'Purchase Orders retrieved successfully', purchaseOrders);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving purchase orders', null, error.message);
    }
  }

  async getById(id) {
    try {
      if (!id) return generateResponse(400, false, 'Purchase Order ID is required');
      const purchaseOrder = await this.service.getPurchaseOrderById(id);
      if (!purchaseOrder) return generateResponse(404, false, 'Purchase Order not found');
      return generateResponse(200, true, 'Purchase Order retrieved successfully', purchaseOrder);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving purchase order', null, error.message);
    }
  }

  async create(data) {
    try {
      if (!data) return generateResponse(400, false, 'Purchase Order data is required');
      const purchaseOrder = await this.service.createPurchaseOrder(data);
      return generateResponse(201, true, 'Purchase Order created successfully', purchaseOrder);
    } catch (error) {
      return generateResponse(500, false, 'Error creating purchase order', null, error.message);
    }
  }

  async update(id, data) {
    try {
      if (!id) return generateResponse(400, false, 'Purchase Order ID is required');
      const purchaseOrder = await this.service.updatePurchaseOrder(id, data);
      return generateResponse(200, true, 'Purchase Order updated successfully', purchaseOrder);
    } catch (error) {
      return generateResponse(500, false, 'Error updating purchase order', null, error.message);
    }
  }

  async delete(id) {
    try {
      if (!id) return generateResponse(400, false, 'Purchase Order ID is required');
      await this.service.deletePurchaseOrder(id);
      return generateResponse(200, true, 'Purchase Order deleted successfully');
    } catch (error) {
      return generateResponse(500, false, 'Error deleting purchase order', null, error.message);
    }
  }
}
