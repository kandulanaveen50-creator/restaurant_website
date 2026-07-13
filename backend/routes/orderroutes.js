const router = require("express").Router();
const { auth, admin } = require("../middleware/authProtect");
const {
  createOrder,
  getOrders,
  updateOrder
} = require("../controllers/ordercontrollers");

router.post("/", auth, createOrder);
router.get("/", auth, getOrders);
router.put("/:id", auth, updateOrder);

module.exports = router;