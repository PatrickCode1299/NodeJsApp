import db from '../db.js'
import bcrypt from 'bcrypt'
function getUsers(req, res){
  db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            res.writeHead(500);
            res.end('Database error');
            return;
        }

       
        let html = '<h1>Users</h1><ul>';
        results.forEach(user => {
            html += `<li>${user.name} - ${user.email}</li>`;
        });
        html += '</ul>';
        html += `
            <h2>Add User</h2>
            <form method="POST" action="/users">
                <input name="name" placeholder="Name" required>
                <input name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Your password" required>
                <button type="submit">Add User</button>
            </form>
            
            <script>
            const params = new URLSearchParams(window.location.search);
            if (params.get('success') === '1') {
                alert('Account created successfully!');
            }
            </script>
        `;

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html);
    });
}



async function addUser(req, res) {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', async () => {
        try {
            const params = new URLSearchParams(body);
            const name = params.get('username')?.trim();
            const email = params.get('email')?.trim();
            const password = params.get('password')?.trim();

            // Check required fields
            if (!name || !email || !password) {
                res.writeHead(400);
                res.end('Missing required fields');
                return;
            }

            // Check if user exists
            const [results] = await db.promise().query(
                'SELECT email FROM users WHERE email = ?',
                [email]
            );

            if (results.length > 0) {
                res.writeHead(403);
                res.end('You already created an account for this user');
                return;
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 8);

            // Insert user
            await db.promise().query(
                'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
                [name, email, hashedPassword]
            );

            res.writeHead(302, { 'Location': '/users?success=1' });
            res.end();

        } catch (err) {
            res.writeHead(500);
            res.end('Server error: ' + err.message);
        }
    });

     
}
async function login(req, res) {
    let body = '';

    req.on('data', chunk => body += chunk.toString());

    req.on('end', () => {
        const params = new URLSearchParams(body);
        let email = params.get('email');
        let password = params.get('password');

        let html = `<h1>Trying to login as ${email} and ${password}</h1>`;

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    });
}
export { login, getUsers, addUser}