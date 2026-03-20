import { databaseSelector } from '@/middleware/databaseSelector';
import OrdersController from '@/controllers/orders.controller';

export async function GET(req, { params }) {
  const repositories = databaseSelector(req);
  const controller = new OrdersController(repositories);
  const { id } = await params;
  return await controller.getById(id);
}

export async function PUT(req, { params }) {
  const repositories = databaseSelector(req);
  const controller = new OrdersController(repositories);
  const { id } = await params;
  const data = await req.json();
  return await controller.update(id, data);
}

export async function DELETE(req, { params }) {
  const repositories = databaseSelector(req);
  const controller = new OrdersController(repositories);
  const { id } = await params;
  return await controller.delete(id);
}
