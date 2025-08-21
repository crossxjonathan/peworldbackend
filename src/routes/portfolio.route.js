const express = require('express');
const { addPortfolio, getAllPortfolio, updatePortfolio, detailPortfolio, deletePortfolio } = require('../controller/portfolio.controller');
const { protect } = require('../middleware/auth'); 
const upload = require('../middleware/upload'); // import multer config

const route = express.Router();

route.post('/', protect, upload.single("upload_image"), addPortfolio);
route.get('/', protect, getAllPortfolio);
route.put('/:id', protect, upload.single("upload_image"), updatePortfolio);
route.get('/:id', protect, detailPortfolio);
route.delete('/:id', protect, deletePortfolio);

module.exports = route;
