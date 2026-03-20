import { databaseSelector } from '@/middleware/databaseSelector';
import PurchaseOrdersController from '@/controllers/purchaseOrders.controller';

export async function GET(req) {
  const repositories = databaseSelector(req);
  const controller = new PurchaseOrdersController(repositories);
  return await controller.getAll();
}

export async function POST(req) {
  const repositories = databaseSelector(req);
  const controller = new PurchaseOrdersController(repositories);
  const data = await req.json();
  return await controller.create(data);
}
