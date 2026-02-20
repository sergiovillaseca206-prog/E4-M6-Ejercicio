const express = require('express');
const fs = require('fs');
const path = require('path');
const hbs = require('hbs');

const app = express();
const PORT = 3000;

const rutaArchivo = path.join(__dirname, 'data', 'mensajes.json');

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Función para eliminar un mensaje

function eliminarMensaje(indice) {

  const rutaArchivo = path.join(__dirname, 'data', 'mensajes.json');

  const data = fs.readFileSync(rutaArchivo, 'utf-8');
  const mensajes = JSON.parse(data);

  mensajes.splice(indice, 1);

  fs.writeFileSync(
    rutaArchivo,
    JSON.stringify(mensajes, null, 2)
  );
}

// ---------------- GET ----------------

app.get('/', (req, res) => {

  const data = fs.readFileSync(rutaArchivo, 'utf-8');
  const mensajes = JSON.parse(data);

  res.render('index', { mensajes });
});

// ---------------- POST ----------------

app.post('/nuevo-mensaje', (req, res) => {

  const nuevoMensaje = {
    usuario: req.body.usuario,
    mensaje: req.body.mensaje
  };

  const data = fs.readFileSync(rutaArchivo, 'utf-8');
  const mensajes = JSON.parse(data);

  mensajes.push(nuevoMensaje);

  fs.writeFileSync(
    rutaArchivo,
    JSON.stringify(mensajes, null, 2)
  );

  res.redirect('/');
});

// ---------------- DELETE ----------------

app.post('/eliminar/:id', (req, res) => {
  const indice = parseInt(req.params.id);

  eliminarMensaje(indice);

  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});