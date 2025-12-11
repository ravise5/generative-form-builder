import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FORM_MODEL_PATH = path.join(__dirname, 'workspace', 'form_model.json');
const OUTPUT_HTML_PATH = path.join(__dirname, 'workspace', 'form.html');
const PORT = 3000;

/**
 * Generates HTML with embedded form JSON
 */
function generateFormHTML(formJson) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Form</title>
  <script src="/scripts/aem.js" type="module"></script>
  <script src="/scripts/scripts.js" type="module"></script>
  <link rel="stylesheet" href="/styles/styles.css">
  <link rel="stylesheet" href="/blocks/form/form.css">
</head>
<body>
  <main>
    <div class="section">
      <div class="form">
        <div>
          <div>
            <pre><code>${formJson}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </main>
</body>
</html>`;
}

/**
 * Reads the form model and generates HTML
 */
function generateForm() {
  try {
    const formModelContent = fs.readFileSync(FORM_MODEL_PATH, 'utf-8');
    
    // Validate JSON
    JSON.parse(formModelContent);
    
    // Generate HTML
    const html = generateFormHTML(formModelContent);
    
    // Write to output file
    fs.writeFileSync(OUTPUT_HTML_PATH, html, 'utf-8');
    
    console.log(`✅ Form HTML generated successfully at ${OUTPUT_HTML_PATH}`);
    console.log(`📝 Generated at: ${new Date().toLocaleString()}`);
    
    return html;
  } catch (error) {
    console.error('❌ Error generating form:', error.message);
    return null;
  }
}

/**
 * Watch for changes to form_model.json
 */
function watchFormModel() {
  console.log(`👀 Watching for changes to: ${FORM_MODEL_PATH}`);
  
  // Generate initial form
  generateForm();
  
  // Watch for file changes
  fs.watch(FORM_MODEL_PATH, (eventType, filename) => {
    if (eventType === 'change') {
      console.log(`\n🔄 Detected change in ${filename}`);
      // Add small delay to ensure file write is complete
      setTimeout(() => {
        generateForm();
      }, 100);
    }
  });
}

/**
 * Get content type based on file extension
 */
function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.mjs': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
  };
  return types[ext] || 'application/octet-stream';
}

/**
 * Serve static files from the project
 */
function serveStaticFile(filePath, res) {
  try {
    const fullPath = path.join(__dirname, filePath);
    const content = fs.readFileSync(fullPath);
    const contentType = getContentType(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (error) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('File not found');
  }
}

/**
 * HTTP Server to serve the generated form and static assets
 */
function createServer() {
  const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }
    
    // Serve generated form HTML
    if (req.url === '/form.html' || req.url === '/') {
      try {
        const html = fs.readFileSync(OUTPUT_HTML_PATH, 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading form HTML');
      }
      return;
    }
    
    // Serve form JSON
    if (req.url === '/form.json') {
      try {
        const json = fs.readFileSync(FORM_MODEL_PATH, 'utf-8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(json);
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading form JSON');
      }
      return;
    }
    
    // Serve static files (scripts, styles, blocks, etc.)
    if (req.url.startsWith('/scripts/') || 
        req.url.startsWith('/styles/') || 
        req.url.startsWith('/blocks/') ||
        req.url.startsWith('/icons/') ||
        req.url.startsWith('/fonts/')) {
      serveStaticFile(req.url.substring(1), res);
      return;
    }
    
    // 404 for everything else
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  });
  
  server.listen(PORT, () => {
    console.log(`\n🚀 Server running at http://localhost:${PORT}`);
    console.log(`📄 Form HTML: http://localhost:${PORT}/form.html`);
    console.log(`📋 Form JSON: http://localhost:${PORT}/form.json`);
    console.log('\nPress Ctrl+C to stop\n');
  });
}

// Start watching and server
watchFormModel();
createServer();

