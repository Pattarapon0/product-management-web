import { type ChangeEvent, type FormEvent, useState } from "react";
import { mockProducts } from "../data/mockProducts";
import { PRODUCT_CATEGORIES, type ProductCategory } from "../types/product";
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

function ProductList() {
  const [products, setProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | typeof ALL_CATEGORIES
  >(ALL_CATEGORIES);
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<NoticeType>(null);
  const [formData, setFormData] = useState<ProductFormState>({
    name: "",
    sku: "",
    price: "",
    stock: "",
    category: PRODUCT_CATEGORIES[0],
  });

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

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
              value={formData.name}
              onChange={handleFormChange}
            />
          </label>
          <label>
            SKU
            <input
              name="sku"
              type="text"
              value={formData.sku}
              onChange={handleFormChange}
            />
          </label>
          <label>
            ราคา
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleFormChange}
            />
          </label>
          <label>
            สต็อก
            <input
              name="stock"
              type="number"
              min="0"
              step="1"
              value={formData.stock}
              onChange={handleFormChange}
            />
          </label>
          <label>
            หมวดหมู่
            <select
              name="category"
              value={formData.category}
              onChange={handleFormChange}
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit" className="submit-button">
          เพิ่มสินค้า
        </button>
      </form>
    </section>
  );
}

export default ProductList;

