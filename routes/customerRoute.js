const express=require('express')
const router=express.Router()
const customerController=require('../controllers/customerController')

router.post('/addCustomer',customerController.createCustomer)
router.get('/getCustomer',customerController.getCustomer)
router.get('/getCustomer/:id',customerController.getById)
router.patch('/getCustomer/:id',customerController.updateCustomer)
router.delete('/delCustomer/:id',customerController.deleteCustomer)


module.exports=router