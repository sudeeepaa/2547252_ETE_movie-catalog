// Movies.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all movies
router.get('/', (req, res) => {
  db.query('SELECT * FROM movies', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// POST Query
router.post('/', (req, res) => {
  const { title, director, genre, release_year, rating } = req.body;
  db.query(
    'INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)',
    [title, director, genre, release_year, rating],
    (err, result) => {
      if (err) throw err;
      res.json({ id: result.insertId, ...req.body });
    }
  );
});

// Update Query
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, director, genre, release_year, rating } = req.body;
  db.query(
    'UPDATE movies SET title=?, director=?, genre=?, release_year=?, rating=? WHERE id=?',
    [title, director, genre, release_year, rating, id],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'Movie updated successfully' });
    }
  );
});

// DELETE Query
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM movies WHERE id = ?', [id], (err, result) => {
    if (err) throw err;
    res.json({ message: 'Movie deleted successfully' });
  });
});

module.exports = router;