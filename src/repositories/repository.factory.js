import MysqlCustomersRepository from './mysql/customers.repository';
import MysqlEmployeesRepository from './mysql/employees.repository';
import MysqlOrdersRepository from './mysql/orders.repository';
import MysqlProductsRepository from './mysql/products.repository';
import MysqlSuppliersRepository from './mysql/suppliers.repository';
import MysqlPurchaseOrdersRepository from './mysql/purchaseOrders.repository';
import MongodbCustomersRepository from './mongodb/customers.repository';
import FirebaseCustomersRepository from './firebase/customers.repository';
import SupabaseCustomersRepository from './supabase/customers.repository';

// Repositories for other entities should be imported here...

export class RepositoryFactory {
  static getRepositories(databaseType) {
    switch (databaseType) {
      case 'mysql':
        return {
          customersRepository: new MysqlCustomersRepository(),
          employeesRepository: new MysqlEmployeesRepository(),
          ordersRepository: new MysqlOrdersRepository(),
          productsRepository: new MysqlProductsRepository(),
          suppliersRepository: new MysqlSuppliersRepository(),
          purchaseOrdersRepository: new MysqlPurchaseOrdersRepository(),
          // other repositories...
        };
      case 'mongodb':
        return {
          customersRepository: new MongodbCustomersRepository(),
          employeesRepository: null,
          ordersRepository: null,
          productsRepository: null,
          suppliersRepository: null,
          purchaseOrdersRepository: null,
          // other repositories...
        };
      case 'firebase':
        return {
          customersRepository: new FirebaseCustomersRepository(),
          employeesRepository: null,
          ordersRepository: null,
          productsRepository: null,
          suppliersRepository: null,
          purchaseOrdersRepository: null,
          // other repositories...
        };
      case 'supabase':
        return {
          customersRepository: new SupabaseCustomersRepository(),
          employeesRepository: null,
          ordersRepository: null,
          productsRepository: null,
          suppliersRepository: null,
          purchaseOrdersRepository: null,
          // other repositories...
        };
      default:
        throw new Error(`Database type ${databaseType} not supported`);
    }
  }
}
