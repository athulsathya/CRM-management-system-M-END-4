const Customer=require('../models/customerModel')

// creating Customer
exports.createCustomer=async(req,res)=>{
    try{
const newCustomer=new Customer(req.body)
await newCustomer.save()
return res.status(200).json({message:'New User Created',data:newCustomer})
    }
    catch(err){
return res.status(404).json({message:'Error occured',error:err.message})
    }
}

// Getting Customer
exports.getCustomer=async(req,res)=>{
try{
const user=await Customer.find()
return res.status(202).json({message:'User retrived successfully',data:user})
}
catch(err){
 return res.status(400).json({ message: `server error ${err.message}` });
}
}

// Getting customerById
exports.getById=async(req,res)=>{
    try{
const user=await Customer.findById(req.params.id)
return res.status(200).json({message:"Retrived by Id ",data:user})
    }
    catch(err){
         return res.status(400).json({ message: `server error ${err.message}` });
    }
}

// Updating customer

exports.updateCustomer = async (req, res) => {
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedCustomer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.status(200).json({
      message: "Customer updated successfully",
      data: updatedCustomer
    });

  } catch (err) {
    res.status(500).json({
      message: "Error occurred",
      error: err.message
    });
  }
};

// Deleting Customer

exports.deleteCustomer = async (req, res) => {
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);

    if (!deletedCustomer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.status(200).json({
      message: "Customer deleted successfully",
      data: deletedCustomer
    });

  } catch (err) {
    res.status(500).json({
      message: "Error occurred",
      error: err.message
    });
  }
};