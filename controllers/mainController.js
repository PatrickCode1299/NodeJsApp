import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function servePage(filename, res, statusCode = 200) {
  const filePath = path.join(__dirname, '..', 'views', filename);

  fs.readFile(filePath, 'utf8', (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Server Error');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': 'text/html' });
    res.end(content);
  });
}

export default servePage;