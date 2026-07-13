const router = require("express").Router();
const { auth, admin } = require("../middleware/authProtect");
const {
  getUsers,
  getUserProfile,
  updateUserProfile,
  changePassword,
  deleteUser
} = require("../controllers/userControllers");

router.get("/", auth, admin, getUsers);
router.get("/profile", auth, getUserProfile);
router.put("/profile", auth, updateUserProfile);
router.put("/profile/password", auth, changePassword);
router.delete("/:id", auth, admin, deleteUser);

module.exports = router;
