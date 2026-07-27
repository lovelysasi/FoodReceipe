import express from 'express';
import {getProducts, updateProduct, deleteProduct, getId, createProduct} from '../Controller/productController.js';  
const router= express.Router();

router.get("/getdata",getProducts);
router.get("/getdata/:id",getId);
router.post("/create", createProduct);
router.put("/update/:id", updateProduct);
router.delete("/delete/:id",deleteProduct);
export default router;

