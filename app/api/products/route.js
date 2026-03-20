import { databaseSelector } from '@/middleware/databaseSelector';
import ProductsController from '@/controllers/products.controller';

export async function GET(req) {
  const repositories = databaseSelector(req);
  const controller = new ProductsController(repositories);
  return await controller.getAll();
}

export async function POST(req) {
  const repositories = databaseSelector(req);
  const controller = new ProductsController(repositories);
  const data = await req.json();
  return await controller.create(data);
}
