type ProductSummaryProps = {
  totalItems: number;
  totalValue: number;
};

const formatPrice = (price: number) => price.toFixed(2);

function ProductSummary({ totalItems, totalValue }: ProductSummaryProps) {
  return (
    <div className="summary-card">
      <p>จำนวนสินค้าที่แสดง: {totalItems} รายการ</p>
      <p>มูลค่ารวมสินค้า: {formatPrice(totalValue)} บาท</p>
    </div>
  );
}

export default ProductSummary;
