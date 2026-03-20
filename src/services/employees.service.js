export default class EmployeesService {
  constructor(employeesRepository) {
    this.employeesRepository = employeesRepository;
  }

  async getAllEmployees() {
    return await this.employeesRepository.findAll();
  }

  async getEmployeeById(id) {
    return await this.employeesRepository.findById(id);
  }

  async createEmployee(data) {
    return await this.employeesRepository.create(data);
  }

  async updateEmployee(id, data) {
    return await this.employeesRepository.update(id, data);
  }

  async deleteEmployee(id) {
    return await this.employeesRepository.delete(id);
  }
}
