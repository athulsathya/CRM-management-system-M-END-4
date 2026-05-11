const express = require("express")
const router = express.Router()
const { authUser } = require("../middleware/authMiddleware")
const { authorizeRole } = require("../middleware/roleMiddleware")
const caseRoute=require('../controllers/casesController')

router.get("/getAllCases", authUser, caseRoute.getAllCases)
router.post("/createCase", authUser, authorizeRole("admin", "staff"), caseRoute.createCase)
router.patch("/updateCase/:id", authUser, authorizeRole("admin", "staff"), caseRoute.updateCase)
router.delete("/deleteCase/:id", authUser, authorizeRole("admin", caseRoute.deleteCase))
router.get("/summary", authUser, authorizeRole("admin"), caseRoute.caseSummary)




module.exports = router