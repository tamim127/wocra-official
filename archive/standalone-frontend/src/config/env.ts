import type { DataSource } from '@app-types/services';

/**
 * Reads the data source from PUBLIC_DATA_SOURCE (see .env.example).
 * Defaults to the local reference provider.
 */
export function getDataSource(): DataSource {
  const value = import.meta.env.PUBLIC_DATA_SOURCE;
  return value === 'wix' ? 'wix' : 'local';
}

export const isDev = import.meta.env.DEV;
