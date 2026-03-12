function ProductCard({ product, onOrder, loading }) {
  const isOut = product.flashSaleStock === 0;
  const isLoading = loading === product.id;

  const fmt = (n) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(n);
  const pct = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;
  const stockPct = Math.max(
    3,
    Math.round((product.flashSaleStock / product.totalStock) * 100),
  );
  const stockColor =
    stockPct < 15 ? "#ef4444" : stockPct < 40 ? "#f97316" : "#22c55e";

  return (
    <div
      className="product-card"
      style={{
        background: "#1a1a1a",
        border: "1px solid #2a2a2a",
        borderRadius: 16,
        padding: "24px 20px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        position: "relative",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        opacity: isOut ? 0.65 : 1,
      }}
    >
      {/* Badge giảm giá */}
      {pct > 0 && (
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "#ef4444",
            color: "#fff",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 17,
            fontWeight: 900,
            padding: "3px 10px",
            borderRadius: 6,
            letterSpacing: "0.03em",
          }}
        >
          -{pct}%
        </div>
      )}

      {/* Tên sản phẩm */}
      <h3
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 16,
          fontWeight: 700,
          color: "#f0f0f0",
          lineHeight: 1.35,
          paddingRight: pct > 0 ? 52 : 0,
          minHeight: 44,
        }}
      >
        {product.name}
      </h3>

      {/* Giá */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 28,
            fontWeight: 900,
            color: "#f97316",
            letterSpacing: "0.01em",
          }}
        >
          {fmt(product.price)}
        </span>
        {product.originalPrice && (
          <span
            style={{
              fontSize: 13,
              color: "#555",
              textDecoration: "line-through",
            }}
          >
            {fmt(product.originalPrice)}
          </span>
        )}
      </div>

      {/* Tồn kho */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 12,
            color: isOut ? "#ef4444" : stockColor,
            fontWeight: 600,
          }}
        >
          {isOut ? "🔴 Hết hàng" : `🟢 Còn ${product.flashSaleStock} sản phẩm`}
        </span>
        <span style={{ fontSize: 11, color: "#555" }}>
          Đã bán {100 - stockPct}%
        </span>
      </div>

      {/* Thanh stock */}
      <div
        style={{
          height: 5,
          background: "#2a2a2a",
          borderRadius: 99,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 99,
            width: `${stockPct}%`,
            background: stockColor,
            transition: "width 0.6s ease",
          }}
        />
      </div>

      {/* Nút mua */}
      <button
        className="buy-btn"
        onClick={() => onOrder(product.id)}
        disabled={isOut || isLoading}
        style={{
          marginTop: 4,
          padding: "13px 0",
          background: isOut
            ? "#2a2a2a"
            : "linear-gradient(135deg, #ef4444, #dc2626)",
          color: isOut ? "#555" : "#fff",
          border: "none",
          borderRadius: 10,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: 15,
          cursor: isOut ? "not-allowed" : "pointer",
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        {isLoading ? (
          <>
            <span
              style={{
                width: 16,
                height: 16,
                border: "2px solid rgba(255,255,255,0.3)",
                borderTopColor: "#fff",
                borderRadius: "50%",
                display: "inline-block",
                animation: "spin 0.7s linear infinite",
              }}
            />
            Đang xử lý...
          </>
        ) : isOut ? (
          "Hết hàng"
        ) : (
          <>
            <span>⚡</span> Mua ngay
          </>
        )}
      </button>
    </div>
  );
}
export default ProductCard;
