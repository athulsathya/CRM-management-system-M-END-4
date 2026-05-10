const express=require('express')
const router=express.Router()
const customerController=require('../controllers/customerController')
const { authMiddleware } = require('../middleware/auth')

router.post('/addCustomer',authMiddleware,customerController.createCustomer)
router.get('/getCustomer',customerController.getCustomer)
router.get('/getCustomer/:id',authMiddleware,customerController.getById)
router.patch('/getCustomer/:id',authMiddleware,customerController.updateCustomer)
router.delete('/delCustomer/:id',customerController.deleteCustomer)


module.exports=router