import http from 'http';

import { getUsers, addUser, login } from './controllers/userController.js';

import servePage from './controllers/mainController.js'

const PORT = 3000
const server = http.createServer((req,res) =>{
const url = req.url.split('?')[0]
if(url === '/'){
  servePage('index.html', res);
} 
else if (url  === '/signup' && req.method === 'GET') {
        servePage('signup.html', res);
}
else if (url  === '/signup' && req.method === 'POST') {
        addUser(req, res);
} 
else if (url  === '/login' && req.method === 'POST') {
        login(req, res);
}
else if (url  === '/login' && req.method === 'GET') {
        servePage('login.html', res);
}
else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Not Found');
 }


});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on Port:${PORT}`);
});