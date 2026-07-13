const router = require("express").Router();
const { auth, admin } = require("../middleware/authProtect");
const {
  getFoods,
  getFoodById,
  addFood,
  updateFood,
  deleteFood
} = require("../controllers/foodcontrollers");

router.get("/", getFoods);
router.get("/:id", getFoodById);
router.post("/", auth, admin, addFood);
router.put("/:id", auth, admin, updateFood);
router.delete("/:id", auth, admin, deleteFood);

module.exports = router;