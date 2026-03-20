export default class PurchaseOrdersService {
  constructor(purchaseOrdersRepository) {
    this.purchaseOrdersRepository = purchaseOrdersRepository;
  }

  async getAllPurchaseOrders() {
    return await this.purchaseOrdersRepository.findAll();
  }

  async getPurchaseOrderById(id) {
    return await this.purchaseOrdersRepository.findById(id);
  }

  async createPurchaseOrder(data) {
    return await this.purchaseOrdersRepository.create(data);
  }

  async updatePurchaseOrder(id, data) {
    return await this.purchaseOrdersRepository.update(id, data);
  }

  async deletePurchaseOrder(id) {
    return await this.purchaseOrdersRepository.delete(id);
  }
}
