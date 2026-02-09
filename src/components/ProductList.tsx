import { type ChangeEvent, type FocusEvent, type SyntheticEvent, useState } from "react";
import { mockProducts } from "../data/mockProducts";
import { PRODUCT_CATEGORIES, type Product, type ProductCategory } from "../types/product";
import ProductFilter from "./ProductFilter";
import ProductForm, { type ProductFormErrors, type ProductFormState } from "./ProductForm";
import ProductNotice from "./ProductNotice";
import ProductSummary from "./ProductSummary";
import ProductTable from "./ProductTable";
import "./ProductList.css";

const ALL_CATEGORIES = "ทั้งหมด";
type NoticeType = "success" | "error" | null;

const INITIAL_FORM_DATA: ProductFormState = {
  name: "",
  sku: "",
  price: "",
  stock: "",
  category: PRODUCT_CATEGORIES[0],
};

const INITIAL_TOUCHED_FIELDS: Record<keyof ProductFormState, boolean> = {
  name: false,
  sku: false,
  price: false,
  stock: false,
  category: false,
};

const validateForm = (
  formData: ProductFormState,
  products: Product[],
): ProductFormErrors => {
  const errors: ProductFormErrors = {};
  const normalizedName = formData.name.trim();
  const normalizedSku = formData.sku.trim();
  const price = Number(formData.price);
  const stock = Number(formData.stock);

  if (normalizedName.length < 3) {
    errors.name = "ชื่อสินค้าต้องมีอย่างน้อย 3 ตัวอักษร";
  }

  if (!normalizedSku) {
    errors.sku = "กรุณากรอก SKU";
  } else if (
    products.some((product) => product.sku.toLowerCase() === normalizedSku.toLowerCase())
  ) {
    errors.sku = "SKU นี้ถูกใช้งานแล้ว";
  }

  if (!formData.price.trim() || Number.isNaN(price) || price <= 0) {
    errors.price = "ราคาต้องมากกว่า 0";
  }

  if (!formData.stock.trim() || Number.isNaN(stock) || !Number.isInteger(stock) || stock < 0) {
    errors.stock = "สต็อกต้องเป็นจำนวนเต็มที่มากกว่าหรือเท่ากับ 0";
  }

  return errors;
};

function ProductList() {
  const [products, setProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | typeof ALL_CATEGORIES
  >(ALL_CATEGORIES);
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<NoticeType>(null);
  const [formData, setFormData] = useState<ProductFormState>(INITIAL_FORM_DATA);
  const [touchedFields, setTouchedFields] = useState(INITIAL_TOUCHED_FIELDS);
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);

  const filteredProducts =
    selectedCategory === ALL_CATEGORIES
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const totalItems = filteredProducts.length;
  const totalValue = filteredProducts.reduce(
    (sum, product) => sum + product.price * product.stock,
    0,
  );
  const formErrors = validateForm(formData, products);
  const isFormValid = Object.keys(formErrors).length === 0;

  const handleSell = (productId: string) => {
    const targetProduct = products.find((product) => product.id === productId);

    if (!targetProduct || targetProduct.stock === 0) {
      setNotice("ขายสินค้าไม่สำเร็จ: สินค้าหมดสต็อก");
      setNoticeType("error");
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId
          ? { ...product, stock: product.stock - 1 }
          : product,
      ),
    );
    setNotice(`ขายสินค้าเรียบร้อย: ${targetProduct.name}`);
    setNoticeType("success");
  };

  const handleFormChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleFieldBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const fieldName = event.target.name as keyof ProductFormState;
    setTouchedFields((current) => ({ ...current, [fieldName]: true }));
  };

  const getFieldError = (fieldName: keyof ProductFormState) =>
    touchedFields[fieldName] || isSubmitAttempted ? formErrors[fieldName] : undefined;

  const handleFormSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitAttempted(true);

    if (!isFormValid) {
      setNotice("เพิ่มสินค้าไม่สำเร็จ: กรุณาตรวจสอบข้อมูลในฟอร์ม");
      setNoticeType("error");
      return;
    }

    const newProduct: Product = {
      id: String(products.length + 1),
      name: formData.name.trim(),
      sku: formData.sku.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
      category: formData.category,
      createdAt: new Date().toISOString(),
    };

    setProducts((currentProducts) => [...currentProducts, newProduct]);
    setFormData(INITIAL_FORM_DATA);
    setTouchedFields(INITIAL_TOUCHED_FIELDS);
    setIsSubmitAttempted(false);
    setNotice(`เพิ่มสินค้าเรียบร้อย: ${newProduct.name}`);
    setNoticeType("success");
  };

  return (
    <section className="product-list">
      <h1>Product List</h1>
      <ProductNotice message={notice} type={noticeType} />
      <ProductFilter
        selectedCategory={selectedCategory}
        onChange={setSelectedCategory}
      />
      <ProductTable products={filteredProducts} onSell={handleSell} />
      <ProductSummary totalItems={totalItems} totalValue={totalValue} />
      <ProductForm
        formData={formData}
        onChange={handleFormChange}
        onBlur={handleFieldBlur}
        onSubmit={handleFormSubmit}
        isFormValid={isFormValid}
        getFieldError={getFieldError}
      />
    </section>
  );
}

export default ProductList;
