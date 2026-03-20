import { databaseSelector } from '@/middleware/databaseSelector';
import EmployeesController from '@/controllers/employees.controller';

export async function GET(req) {
  const repositories = databaseSelector(req);
  const controller = new EmployeesController(repositories);
  return await controller.getAll();
}

export async function POST(req) {
  const repositories = databaseSelector(req);
  const controller = new EmployeesController(repositories);
  const data = await req.json();
  return await controller.create(data);
}
