const express = require('express');
const {insertSampleProduct, getProductAnalysis, getProductStats} = require('../controllers/product-controller');

const router = express.Router();

router.post('/add', insertSampleProduct);
router.get("/stats", getProductStats);
router.get('/analysis', getProductAnalysis);

module.exports = router;