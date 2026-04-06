// db.js
import mysql from 'mysql2'

// Replace with your Docker container credentials
const db = mysql.createConnection({
  host: 'mysql-db',    // or the Docker container IP
  user: 'appuser',
  password: 'password',
  database: 'appdb'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL!');
});
export default db;