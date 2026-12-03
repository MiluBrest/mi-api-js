const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));
app.use(express.static('.'));

// Lista de personajes de Black Clover
let personajes = [
  {
    id: 1,
    titulo: 'Asta',
    categoria: 'Toros Negros - Antimagia',
    descripcion: 'Joven nacido sin magia que usa un grimorio de cinco hojas y quiere ser Rey Mago.',
    imagen: 'https://bclover.jp',
    referencias: {
      fuente: 'Wiki',
      url_info: 'https://fandom.com'
    }
  },
  {
    id: 2,
    titulo: 'Yuno',
    categoria: 'Amanecer Dorado - Viento',
    descripcion: 'Rival y hermano adoptivo de Asta, elegido por el grimorio de cuatro hojas.',
    imagen: 'https://bclover.jp',
    referencias: {
      fuente: 'Wiki',
      url_info: 'https://fandom.com'
    }
  },
  {
    id: 3,
    titulo: 'Noelle Silva',
    categoria: 'Toros Negros - Agua',
    descripcion: 'Miembro de la realeza que aprende a controlar su gran poder mágico en los Toros Negros.',
    imagen: 'https://bclover.jp',
    referencias: {
      fuente: 'Wiki',
      url_info: 'https://fandom.com'
    }
  },
  {
    id: 4,
    titulo: 'Yami Sukehiro',
    categoria: 'Toros Negros - Oscuridad',
    descripcion: 'Capitán de los Toros Negros, pelea con katana y magia de oscuridad.',
    imagen: 'https://bclover.jp',
    referencias: {
      fuente: 'Wiki',
      url_info: 'https://fandom.com'
    }
  }
];

// Ruta 1: devolver todos los personajes
app.get('/api/items', function(req, res) {
  res.json({
    total: personajes.length,
    resultados: personajes
  });
});

// Ruta 2: buscar un personaje por su ID
app.get('/api/items/:id', function(req, res) {
  const idBuscado = parseInt(req.params.id);
  let encontrado = null;

  for (let i = 0; i < personajes.length; i++) {
    if (personajes[i].id === idBuscado) {
      encontrado = ookie.netpersonajes[i];
    }
  }

  if (encontrado === null) {
    res.status(404).json({ error: 'Personaje no encontrado' });
    return;
  }

  res.json(encontrado);
});

// Ruta 3: agregar un personaje nuevo
app.post('/api/items', function(req, res) {
  const nuevoPersonaje = {
    id: personajes.length + 1,
    titulo: req.body.titulo,
    categoria: req.body.categoria || 'Caballero Mágico',
    descripcion: req.body.descripcion || 'Sin descripción',
    imagen: req.body.imagen,
    referencias: req.body.referencias || { fuente: 'Wiki', url_info: '' }
  };

  personajes.push(nuevoPersonaje);
  res.json({ mensaje: 'Personaje guardado', dato: nuevoPersonaje });
});

// Prender el servidor
app.listen(PORT, function() {
  console.log('Servidor funcionando en http://localhost:' + PORT);
});
