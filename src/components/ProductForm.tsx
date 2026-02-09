import { type ChangeEvent, type FocusEvent, type SyntheticEvent } from "react";
import { PRODUCT_CATEGORIES, type ProductCategory } from "../types/product";

export type ProductFormState = {
  name: string;
  sku: string;
  price: string;
  stock: string;
  category: ProductCategory;
};

export type ProductFormErrors = Partial<Record<keyof ProductFormState, string>>;

type ProductFormProps = {
  formData: ProductFormState;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (event: SyntheticEvent<HTMLFormElement>) => void;
  isFormValid: boolean;
  getFieldError: (fieldName: keyof ProductFormState) => string | undefined;
};

function ProductForm({
  formData,
  onChange,
  onBlur,
  onSubmit,
  isFormValid,
  getFieldError,
}: ProductFormProps) {
  const getInputErrorClass = (fieldName: keyof ProductFormState) =>
    getFieldError(fieldName) ? "input-error" : "";

  return (
    <form className="product-form" onSubmit={onSubmit}>
      <h2>เพิ่มสินค้าใหม่</h2>
      <div className="form-grid">
        <label>
          ชื่อสินค้า
          <input
            name="name"
            type="text"
            className={getInputErrorClass("name")}
            value={formData.name}
            onChange={onChange}
            onBlur={onBlur}
          />
          {getFieldError("name") ? (
            <span className="form-error">{getFieldError("name")}</span>
          ) : null}
        </label>
        <label>
          SKU
          <input
            name="sku"
            type="text"
            className={getInputErrorClass("sku")}
            value={formData.sku}
            onChange={onChange}
            onBlur={onBlur}
          />
          {getFieldError("sku") ? (
            <span className="form-error">{getFieldError("sku")}</span>
          ) : null}
        </label>
        <label>
          ราคา
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            className={getInputErrorClass("price")}
            value={formData.price}
            onChange={onChange}
            onBlur={onBlur}
          />
          {getFieldError("price") ? (
            <span className="form-error">{getFieldError("price")}</span>
          ) : null}
        </label>
        <label>
          สต็อก
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            className={getInputErrorClass("stock")}
            value={formData.stock}
            onChange={onChange}
            onBlur={onBlur}
          />
          {getFieldError("stock") ? (
            <span className="form-error">{getFieldError("stock")}</span>
          ) : null}
        </label>
        <label>
          หมวดหมู่
          <select
            name="category"
            value={formData.category}
            onChange={onChange}
            onBlur={onBlur}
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
  );
}

export default ProductForm;
