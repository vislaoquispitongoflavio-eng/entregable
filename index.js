const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

// Middleware para procesar JSON
app.use(express.json());

// 1. RUTA PRINCIPAL: Panel de Bienvenida con Estilo
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>API Dashboard - Sound & Music</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
      <style>
        body { background-color: #f4f6f9; font-family: 'Segoe UI', sans-serif; }
        .hero-section { 
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); 
          color: white; 
          padding: 80px 0; 
          border-radius: 0 0 50px 50px; 
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
        .card { border: none; border-radius: 15px; transition: transform 0.3s; }
        .card:hover { transform: translateY(-5px); }
      </style>
    </head>
    <body>
      <div class="hero-section text-center">
        <h1 class="display-4 fw-bold">🚀 API de Node.js Lista</h1>
        <p class="lead">Sistema de Gestión de Inventario Profesional</p>
      </div>

      <div class="container mt-5">
        <div class="row justify-content-center">
          <div class="col-md-6">
            <div class="card shadow-sm p-4 text-center">
              <h3 class="text-primary mb-3">Estado del Servidor</h3>
              <p class="text-muted">El servidor está corriendo exitosamente en el puerto <strong>${port}</strong>.</p>
              <hr>
              <div class="d-grid gap-3">
                <a href="/productos" class="btn btn-primary btn-lg shadow">📦 Ver Inventario Estilizado</a>
                <p class="small text-secondary">Proyecto: Entregable SENATI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// 2. RUTA DE PRODUCTOS: Tabla Dinámica desde db.json
app.get('/productos', (req, res) => {
  fs.readFile('db.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('<h1>Error al leer la base de datos</h1>');
    }
    
    const db = JSON.parse(data);
    const productos = db.productos;

    // Generar filas de la tabla con lógica de colores para el stock
    let filas = '';
    productos.forEach(p => {
      const stockClass = p.stock < 5 ? 'bg-danger' : 'bg-success';
      filas += `
        <tr>
          <td><span class="text-muted small">#${p.id}</span></td>
          <td class="fw-bold">${p.nombre}</td>
          <td><span class="badge bg-light text-dark border">${p.categoria}</span></td>
          <td class="text-primary fw-bold">S/ ${p.precio.toFixed(2)}</td>
          <td><span class="badge ${stockClass}">${p.stock} unid.</span></td>
        </tr>
      `;
    });

    res.send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <title>Inventario | ${db.empresa.nombre}</title>
        <style>
          body { background-color: #f8f9fa; }
          .container { max-width: 1000px; }
          .table-box { background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
          .table thead { background-color: #212529; color: white; }
          .btn-back { border-radius: 20px; }
        </style>
      </head>
      <body>
        <nav class="navbar navbar-dark bg-dark mb-4">
          <div class="container">
            <span class="navbar-brand mb-0 h1">📦 Sound & Music Manager</span>
            <a href="/" class="btn btn-outline-light btn-sm btn-back px-3">← Inicio</a>
          </div>
        </nav>

        <div class="container">
          <div class="row mb-4">
            <div class="col">
              <h2 class="fw-bold text-dark">Control de Stock</h2>
              <p class="text-muted">${db.empresa.nombre} - ${db.empresa.ubicación}</p>
            </div>
          </div>

          <div class="table-box">
            <table class="table table-hover mb-0 align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Descripción del Producto</th>
                  <th>Categoría</th>
                  <th>Precio Venta</th>
                  <th>Stock Actual</th>
                </tr>
              </thead>
              <tbody>
                ${filas}
              </tbody>
            </table>
          </div>
          
          <footer class="text-center mt-5 pb-4 text-secondary">
            <small>&copy; 2026 - Panel Administrativo de Node.js</small>
          </footer>
        </div>
      </body>
      </html>
    `);
  });
});

// 3. INICIO DEL SERVIDOR
app.listen(port, () => {
  console.log(`\x1b[32m%s\x1b[0m`, `>>> Servidor iniciado correctamente!`);
  console.log(`Accede en: http://localhost:${port}`);
});