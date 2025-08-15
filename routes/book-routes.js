const express = require('express');
const {createAuthor, createBook, getBookByAuthor} = require('../controllers/book-controller');

const router = express.Router();

router.post('/add-author', createAuthor);
router.post('/add-book', createBook);
router.get('/get-book/:id', getBookByAuthor);

module.exports = router;