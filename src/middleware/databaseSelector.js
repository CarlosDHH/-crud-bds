import { RepositoryFactory } from '../repositories/repository.factory';

export const databaseSelector = (req) => {
  const dbType = req.headers.get('x-database') || 'mysql';
  return RepositoryFactory.getRepositories(dbType);
};
