interface ProductStatusProps {
  isActive: boolean;
}

function ProductStatus({ isActive }: ProductStatusProps) {
  return (
    <span
      className={
        isActive
          ? "rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800"
          : "rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-800"
      }
    >
      {isActive ? "Available" : "Unavailable"}
    </span>
  );
}

export default ProductStatus;