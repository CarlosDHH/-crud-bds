import { databaseSelector } from '@/middleware/databaseSelector';
import OrdersController from '@/controllers/orders.controller';

export async function GET(req) {
  const repositories = databaseSelector(req);
  const controller = new OrdersController(repositories);
  return await controller.getAll();
}

export async function POST(req) {
  const repositories = databaseSelector(req);
  const controller = new OrdersController(repositories);
  const data = await req.json();
  return await controller.create(data);
}
