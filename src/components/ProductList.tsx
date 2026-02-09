import { mockProducts } from "../data/mockProducts";
import "./ProductList.css";

const formatPrice = (price: number) => price.toFixed(2);

function ProductList() {
  return (
    <section className="product-list">
      <h1>Product List</h1>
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
          {mockProducts.map((product) => {
            const isOutOfStock = product.stock === 0;
            const isLowStock = product.stock < 10;

            return (
              <tr key={product.id} className={isOutOfStock ? "out-of-stock" : ""}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{formatPrice(product.price)}</td>
                <td className={isLowStock ? "low-stock" : ""}>{product.stock}</td>
                <td>
                  <button type="button">ขาย</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

export default ProductList;
