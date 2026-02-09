import type { Product } from "../types/product";

type ProductTableProps = {
  products: Product[];
  onSell: (productId: string) => void;
};

const formatPrice = (price: number) => price.toFixed(2);

function ProductTable({ products, onSell }: ProductTableProps) {
  return (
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
        {products.map((product) => {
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
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => onSell(product.id)}
                >
                  ขาย
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default ProductTable;
