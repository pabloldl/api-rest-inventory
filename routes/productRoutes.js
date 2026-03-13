const router = require("express").Router();
const productController = require("../controllers/productController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, productController.getProducts);

router.get("/:id", auth, productController.getProduct);

router.post("/", auth, productController.createProduct);

router.put("/:id", auth, productController.updateProduct);

router.delete("/:id", auth, productController.deleteProduct);

module.exports = router;