import { DataSourceOptions } from 'typeorm';
import { join } from 'path';
import { DataSource } from 'typeorm/browser';

const config: DataSourceOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'devuser',
  password: '123456',
  database: 'blog',
  // Giải pháp an toàn nhất cho cả môi trường Dev (ts) và Prod (js) trong NestJS
  entities: [join(__dirname, '**', '*.entity.{ts,js}')],
  migrationsTableName: 'migrations',
  migrations: [join(__dirname, 'migrations', '**', '*.{ts,js}')],
};

const AppDataSource = new DataSource(config);

export { AppDataSource };

export default config;
