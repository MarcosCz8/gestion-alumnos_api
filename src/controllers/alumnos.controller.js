const pool = require('../db/conexion');

// GET /alumnos
const obtenerAlumnos = async (req, res) => {
  
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  try {
    // Query paginada
    const result = await pool.query(
      `SELECT *
      FROM alumno
      WHERE activo = true
      ORDER BY id_alumno
      LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    // Total de registros
    const totalResult = await pool.query(
      'SELECT COUNT(*) FROM alumno WHERE activo = true'
    );

    // Respuesta profesional
    res.json({
      page,
      limit,
      total: parseInt(totalResult.rows[0].count),
      data: result.rows
    });

  } catch (error) {
    res.status(500).json({ error: 'Error al obtener alumnos' });
  }
};

// POST /alumnos
const crearAlumno = async (req, res) => {
  const { nombre, apellido, dni, email, telefono } = req.body;

  if (!nombre || !apellido) {
    return res.status(400).json({ error: 'Nombre y apellido son obligatorios' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO alumno (nombre, apellido, dni, email, telefono)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [nombre, apellido, dni, email, telefono]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear alumno' });
  }
};

// PUT /alumnos/:id
const actualizarAlumno = async (req, res) => {
  const id = Number(req.params.id);
  const { nombre, apellido, dni, email, telefono } = req.body;

  if (isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  if (!nombre || !apellido) {
    return res.status(400).json({
      error: 'Nombre y apellido son obligatorios'
    });
  }

  try {

// 1️⃣ VALIDAR DNI DUPLICADO (ANTES DEL UPDATE)
    if (dni) {
      const dniExiste = await pool.query(
        'SELECT 1 FROM alumno WHERE dni = $1 AND id_alumno <> $2',
        [dni, id]
      );

      if (dniExiste.rowCount > 0) {
        return res.status(409).json({
          error: 'El DNI ya está en uso por otro alumno'
        });
      }
    }

    const result = await pool.query(
      `
      UPDATE alumno
      SET nombre = $1,
          apellido = $2,
          dni = $3,
          email = $4,
          telefono = $5
      WHERE id_alumno = $6 AND activo = true
      RETURNING *
      `,
      [nombre, apellido, dni, email, telefono, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: 'Alumno no encontrado'
      });
    }

    res.json({
      mensaje: 'Alumno actualizado correctamente',
      alumno: result.rows[0]
    });

  } catch (error) {
  if (error.code === '23505') {
    return res.status(409).json({
      error: 'El DNI ya pertenece a otro alumno'
    });
  }

  console.error(error);
  res.status(500).json({
    error: 'Error al actualizar alumno'
  });
}

};

// DELETE /alumnos/:id
const eliminarAlumno = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Verificar si existe y esta activo
    const alumno = await pool.query(
      'SELECT id_alumno FROM alumno WHERE id_alumno = $1 AND activo = true',
      [id]
    );

    if (alumno.rowCount === 0) {
      return res.status(404).json({ error: 'Alumno no encontrado' });
    }

    // 2. Borrado lógico
    await pool.query(
      'UPDATE alumno SET activo = false WHERE id_alumno = $1',
      [id]
    );

    // 3. Respuesta OK
    res.json({ mensaje: 'Alumno eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar alumno' });
  }
};




module.exports = {
  obtenerAlumnos,
  crearAlumno,
  actualizarAlumno,
  eliminarAlumno
  
};
