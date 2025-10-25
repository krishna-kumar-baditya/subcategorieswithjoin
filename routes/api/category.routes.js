const CategoryController = require('../../controllers/category.controller')
const router = require('express').Router()
router.post('/add',CategoryController.add)
router.get('/list',CategoryController.list)
module.exports = router