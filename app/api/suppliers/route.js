import { databaseSelector } from '@/middleware/databaseSelector';
import SuppliersController from '@/controllers/suppliers.controller';

export async function GET(req) {
  const repositories = databaseSelector(req);
  const controller = new SuppliersController(repositories);
  return await controller.getAll();
}

export async function POST(req) {
  const repositories = databaseSelector(req);
  const controller = new SuppliersController(repositories);
  const data = await req.json();
  return await controller.create(data);
}
