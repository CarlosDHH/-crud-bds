import { databaseSelector } from '@/middleware/databaseSelector';
import CustomersController from '@/controllers/customers.controller';

export async function GET(req) {
  const repositories = databaseSelector(req);
  const controller = new CustomersController(repositories);
  return await controller.getAll();
}

export async function POST(req) {
  const repositories = databaseSelector(req);
  const controller = new CustomersController(repositories);
  const data = await req.json();
  return await controller.create(data);
}
