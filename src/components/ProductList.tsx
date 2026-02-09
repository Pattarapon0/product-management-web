import { type ChangeEvent, type FocusEvent, type FormEvent, useState } from "react";
import { mockProducts } from "../data/mockProducts";
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from "../types/product";
import "./ProductList.css";

const formatPrice = (price: number) => price.toFixed(2);
const ALL_CATEGORIES = "ทั้งหมด";
type NoticeType = "success" | "error" | null;

type ProductFormState = {
  name: string;
  sku: string;
  price: string;
  stock: string;
  category: ProductCategory;
};

type ProductFormErrors = Partial<Record<keyof ProductFormState, string>>;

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
    products.some(
      (product) => product.sku.toLowerCase() === normalizedSku.toLowerCase(),
    )
  ) {
    errors.sku = "SKU นี้ถูกใช้งานแล้ว";
  }

  if (!formData.price.trim() || Number.isNaN(price) || price <= 0) {
    errors.price = "ราคาต้องมากกว่า 0";
  }

  if (
    !formData.stock.trim() ||
    Number.isNaN(stock) ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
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

  const getFilteredProducts = () => {
    if (selectedCategory === ALL_CATEGORIES) {
      return products;
    }

    return products.filter((product) => product.category === selectedCategory);
  };

  const filteredProducts = getFilteredProducts();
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

  const handleFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleFieldBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const fieldName = event.target.name as keyof ProductFormState;
    setTouchedFields((current) => ({
      ...current,
      [fieldName]: true,
    }));
  };

  const shouldShowError = (fieldName: keyof ProductFormState) =>
    touchedFields[fieldName] || isSubmitAttempted;

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitAttempted(true);

    if (!isFormValid) {
      setNotice("เพิ่มสินค้าไม่สำเร็จ: กรุณาตรวจสอบข้อมูลในฟอร์ม");
      setNoticeType("error");
      return;
    }

    const newProduct: Product = {
      id: crypto.randomUUID(),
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
      {notice ? (
        <p
          className={`notice ${noticeType === "error" ? "notice-error" : "notice-success"}`}
        >
          {notice}
        </p>
      ) : null}
      <div className="filter-bar">
        <label htmlFor="category-filter">หมวดหมู่:</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) =>
            setSelectedCategory(
              event.target.value as ProductCategory | typeof ALL_CATEGORIES,
            )
          }
        >
          <option value={ALL_CATEGORIES}>{ALL_CATEGORIES}</option>
          {PRODUCT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th>รหัสสินค้า (SKU)</th>
            <th>ชื่อสินค้า</th>
            <th>หมวดหมู่</th>
            <th>ราคา (บาท)</th>
            <th>สต็อก</th>
            <th>การจัดการ</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => {
            const isOutOfStock = product.stock === 0;
            const isLowStock = product.stock < 10;

            return (
              <tr
                key={product.id}
                className={isOutOfStock ? "out-of-stock" : ""}
              >
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{formatPrice(product.price)}</td>
                <td className={isLowStock ? "low-stock" : ""}>
                  {product.stock}
                </td>
                <td>
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={() => handleSell(product.id)}
                  >
                    ขาย
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="summary-card">
        <p>จำนวนสินค้าที่แสดง: {totalItems} รายการ</p>
        <p>มูลค่ารวมสินค้า: {formatPrice(totalValue)} บาท</p>
      </div>

      <form className="product-form" onSubmit={handleFormSubmit}>
        <h2>เพิ่มสินค้าใหม่</h2>
        <div className="form-grid">
          <label>
            ชื่อสินค้า
            <input
              name="name"
              type="text"
              className={shouldShowError("name") && formErrors.name ? "input-error" : ""}
              value={formData.name}
              onChange={handleFormChange}
              onBlur={handleFieldBlur}
            />
            {shouldShowError("name") && formErrors.name ? (
              <span className="form-error">{formErrors.name}</span>
            ) : null}
          </label>
          <label>
            SKU
            <input
              name="sku"
              type="text"
              className={shouldShowError("sku") && formErrors.sku ? "input-error" : ""}
              value={formData.sku}
              onChange={handleFormChange}
              onBlur={handleFieldBlur}
            />
            {shouldShowError("sku") && formErrors.sku ? (
              <span className="form-error">{formErrors.sku}</span>
            ) : null}
          </label>
          <label>
            ราคา
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              className={shouldShowError("price") && formErrors.price ? "input-error" : ""}
              value={formData.price}
              onChange={handleFormChange}
              onBlur={handleFieldBlur}
            />
            {shouldShowError("price") && formErrors.price ? (
              <span className="form-error">{formErrors.price}</span>
            ) : null}
          </label>
          <label>
            สต็อก
            <input
              name="stock"
              type="number"
              min="0"
              step="1"
              className={shouldShowError("stock") && formErrors.stock ? "input-error" : ""}
              value={formData.stock}
              onChange={handleFormChange}
              onBlur={handleFieldBlur}
            />
            {shouldShowError("stock") && formErrors.stock ? (
              <span className="form-error">{formErrors.stock}</span>
            ) : null}
          </label>
          <label>
            หมวดหมู่
            <select
              name="category"
              value={formData.category}
              onChange={handleFormChange}
              onBlur={handleFieldBlur}
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit" className="submit-button" disabled={!isFormValid}>
          เพิ่มสินค้า
        </button>
      </form>
    </section>
  );
}

export default ProductList;

