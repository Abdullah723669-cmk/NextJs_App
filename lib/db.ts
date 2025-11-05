import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'mamun@1974',
  database: 'super_shop',
});

export default pool;