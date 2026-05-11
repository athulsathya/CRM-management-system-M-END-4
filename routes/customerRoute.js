const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customerController");
const { authUser } = require("../middleware/authMiddleware");
const { authorizeRole } = require("../middleware/roleMiddleware");

router.post(
  "/addCustomer",
  authUser,
  authorizeRole("admin"),
  customerController.createCustomer,
);

router.get("/getCustomer", customerController.getCustomer);

router.get(
  "/getCustomer/:id",
  authUser,
  authorizeRole("admin"),
  customerController.getById,
);

router.patch(
  "/getCustomer/:id",
  authUser,
  authorizeRole("admin"),
  customerController.updateCustomer,
);

router.delete(
  "/delCustomer/:id",
  authUser,
  authorizeRole("admin"),
  customerController.deleteCustomer,
);

module.exports = router;
