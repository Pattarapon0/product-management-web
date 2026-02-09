import { PRODUCT_CATEGORIES, type ProductCategory } from "../types/product";

type ProductFilterProps = {
  selectedCategory: ProductCategory | "ทั้งหมด";
  onChange: (nextCategory: ProductCategory | "ทั้งหมด") => void;
};

function ProductFilter({ selectedCategory, onChange }: ProductFilterProps) {
  return (
    <div className="filter-bar">
      <label htmlFor="category-filter">หมวดหมู่:</label>
      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(event) =>
          onChange(event.target.value as ProductCategory | "ทั้งหมด")
        }
      >
        <option value="ทั้งหมด">ทั้งหมด</option>
        {PRODUCT_CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ProductFilter;
