const express = require('express');
const router = express.Router();

const {
  obtenerAlumnos,
  crearAlumno,
  actualizarAlumno,
  eliminarAlumno
} = require('../controllers/alumnos.controller');

// GET /alumnos
router.get('/', obtenerAlumnos);

// POST /alumnos
router.post('/', crearAlumno);

//PUT /alumnos/:id
router.put('/:id', actualizarAlumno);

// DELETE /alumnos/:id
router.delete('/:id', eliminarAlumno);



module.exports = router;
