import express from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

// This server is only for AI Studio preview purposes.
// The actual application is designed to run on a Rocky Linux PHP/MySQL server.

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Campus Student Marketplace | PHP Project</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <script src="https://unpkg.com/lucide@latest"></script>
        <style>
            body { background: #f8f9fa; padding: 2rem; }
            .project-card { max-width: 800px; margin: auto; background: white; padding: 3rem; border-radius: 1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
            .file-list { font-family: monospace; background: #222; color: #0f0; padding: 1.5rem; border-radius: 0.5rem; }
            .badge-php { background: #777bb3; color: white; }
        </style>
    </head>
    <body>
        <div class="project-card">
            <div class="text-center mb-5">
                <div class="display-4 fw-bold text-primary mb-2">Campus Market</div>
                <div class="h5 text-muted">PHP/MySQL University Internal System</div>
                <span class="badge bg-success">Ready for Rocky Linux Deployment</span>
            </div>

            <h5>Project Status</h5>
            <p>All PHP files, database schemas, and security configurations have been generated according to the "Senior PHP Developer" requirements.</p>

            <div class="alert alert-info">
                <strong>Environment Note:</strong> The AI Studio preview runs on Node.js. Since PHP is not natively executable in this specific container terminal, you can browse the <code>/project-root</code> files in the sidebar. These files are ready to be uploaded to your Apache server.
            </div>

            <h5 class="mt-4 mb-3">Generated Files Structure:</h5>
            <div class="file-list">
                /admin/dashboard.php<br>
                /admin/login.php<br>
                /admin/products.php<br>
                /admin/users.php<br>
                /config/db.php<br>
                /includes/header.php<br>
                /includes/navbar.php<br>
                /includes/footer.php<br>
                /uploads/<br>
                index.php<br>
                login.php<br>
                register.php<br>
                dashboard.php<br>
                product.php<br>
                database.sql<br>
                README.md
            </div>

            <div class="mt-5 d-grid gap-2">
                <button class="btn btn-primary btn-lg" onclick="window.alert('The full PHP source code is available in the file explorer. Download the ZIP or migrate via GitHub as requested.')">
                    Review PHP Source Code
                </button>
            </div>
        </div>
        <script>lucide.createIcons();</script>
    </body>
    </html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Preview server running on http://localhost:${PORT}`);
});
