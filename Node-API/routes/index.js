var express = require("express");
var router = express.Router();
var userController = require("../Controller/user");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "img") {
      cb(null, "public/images/mainimage");
    }
    if (file.fieldname === "hoverimg") {
      cb(null, "public/images/hoverimage");
    }
    if (file.fieldname === "cartimage") {
      cb(null, "public/images/mainimage");
    }
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname),
    );
  },
});

const upload = multer({ storage: storage });

router.post(
  "/Product/create",
  upload.fields([
    { name: "img", maxCount: 1 },
    { name: "hoverimg", maxCount: 1 },
  ]),
  userController.Productcreate,
);

router.post("/signup", userController.Signup);
router.post("/login", userController.Login);
router.post("/contact", userController.Contactcreate);
router.get("/findbyid", userController.findbyid);
router.get("/show", userController.productshow);

router.patch("/update", userController.productUpdate);

router.get("/delete", userController.productDelete);

// ================================================addcart========================================
router.post(
  "/addcart/create",
  upload.fields([{ name: "cartimage", maxCount: 1 }]),
  userController.whishlistcreate,
);

router.get("/wishlist/show", userController.whishlistshow);

router.get("/findone", userController.findone);

router.delete("/wishdelete", userController.whishDelete);

router.patch("/bestseller", userController.toggleBestseller);

// ========================================== allproductshow ==========================================================================

module.exports = router;
