type NoticeType = "success" | "error" | null;

type ProductNoticeProps = {
  message: string;
  type: NoticeType;
};

function ProductNotice({ message, type }: ProductNoticeProps) {
  if (!message) {
    return null;
  }

  return (
    <p className={`notice ${type === "error" ? "notice-error" : "notice-success"}`}>
      {message}
    </p>
  );
}

export default ProductNotice;
