import EmployeesService from '../services/employees.service';
import { generateResponse } from '../utils/response';

export default class EmployeesController {
  constructor(repositories) {
    this.service = new EmployeesService(repositories.employeesRepository);
  }

  async getAll() {
    try {
      const employees = await this.service.getAllEmployees();
      return generateResponse(200, true, 'Employees retrieved successfully', employees);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving employees', null, error.message);
    }
  }

  async getById(id) {
    try {
      if (!id) return generateResponse(400, false, 'Employee ID is required');
      const employee = await this.service.getEmployeeById(id);
      if (!employee) return generateResponse(404, false, 'Employee not found');
      return generateResponse(200, true, 'Employee retrieved successfully', employee);
    } catch (error) {
      return generateResponse(500, false, 'Error retrieving employee', null, error.message);
    }
  }

  async create(data) {
    try {
      if (!data) return generateResponse(400, false, 'Employee data is required');
      const employee = await this.service.createEmployee(data);
      return generateResponse(201, true, 'Employee created successfully', employee);
    } catch (error) {
      return generateResponse(500, false, 'Error creating employee', null, error.message);
    }
  }

  async update(id, data) {
    try {
      if (!id) return generateResponse(400, false, 'Employee ID is required');
      const employee = await this.service.updateEmployee(id, data);
      return generateResponse(200, true, 'Employee updated successfully', employee);
    } catch (error) {
      return generateResponse(500, false, 'Error updating employee', null, error.message);
    }
  }

  async delete(id) {
    try {
      if (!id) return generateResponse(400, false, 'Employee ID is required');
      await this.service.deleteEmployee(id);
      return generateResponse(200, true, 'Employee deleted successfully');
    } catch (error) {
      return generateResponse(500, false, 'Error deleting employee', null, error.message);
    }
  }
}
