const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoryController');

router.get('/', controller.all);
router.get('/:id', controller.find);
router.post('/', controller.save);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;