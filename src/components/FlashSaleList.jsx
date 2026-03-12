import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import Toast from "./Toast";
import { getProducts, placeOrder } from "../services/flashSaleService";

const USER_ID = 1;

function FlashSaleList() {
  const [products, setProducts] = useState([]);
  const [loadingPage, setLoadingPage] = useState(true);
  const [loading, setLoading] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  // Gọi API lấy sản phẩm khi load trang
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch(() => showToast("Không thể tải sản phẩm!", "error"))
      .finally(() => setLoadingPage(false));
  }, []);

  // Countdown
  useEffect(() => {
    const end = new Date();
    end.setHours(23, 59, 59, 0);
    const tick = () => {
      const d = Math.max(0, end - new Date());
      setTime({
        h: Math.floor(d / 3600000),
        m: Math.floor((d % 3600000) / 60000),
        s: Math.floor((d % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3500);
  };

  const handleOrder = async (productId) => {
    setLoading(productId);
    try {
      const res = await placeOrder(productId, USER_ID, 1);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId
            ? { ...p, flashSaleStock: Math.max(0, p.flashSaleStock - 1) }
            : p,
        ),
      );
      showToast(`Mã đơn hàng: ${res.orderId}`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Đặt hàng thất bại!", "error");
    } finally {
      setLoading(null);
    }
  };

  const pad = (n) => String(n).padStart(2, "0");

  // Loading spinner
  if (loadingPage)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0f0f0f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center", color: "#555" }}>
          <div
            style={{
              width: 44,
              height: 44,
              border: "3px solid #2a2a2a",
              borderTopColor: "#ef4444",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 16px",
            }}
          />
          <p style={{ fontSize: 14, letterSpacing: "0.05em" }}>
            Đang tải sản phẩm...
          </p>
        </div>
      </div>
    );

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", width: "100%" }}>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "" })}
      />

      {/* ── HEADER ── */}
      <header
        style={{
          width: "100%",
          background: "linear-gradient(135deg, #1a0000 0%, #0f0f0f 100%)",
          borderBottom: "1px solid #1f1f1f",
          padding: "0 40px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "28px 0",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          {/* Title */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#ef4444",
                padding: "4px 12px",
                borderRadius: 4,
                marginBottom: 8,
                animation: "pulse-red 2s infinite",
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  color: "#fff",
                }}
              >
                ⚡ ĐANG DIỄN RA
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(48px, 6vw, 80px)",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 0.95,
                letterSpacing: "0.02em",
                textShadow: "0 0 40px rgba(239,68,68,0.3)",
              }}
            >
              FLASH
              <br />
              SALE
            </h1>
          </div>

          {/* Countdown */}
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: 11,
                color: "#666",
                letterSpacing: "0.12em",
                marginBottom: 10,
                textTransform: "uppercase",
              }}
            >
              Kết thúc sau
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {[time.h, time.m, time.s].map((val, i) => (
                <div
                  key={i}
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  <div
                    style={{
                      background: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                      borderRadius: 8,
                      padding: "10px 16px",
                      minWidth: 64,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: 38,
                        fontWeight: 900,
                        color: "#ef4444",
                        lineHeight: 1,
                      }}
                    >
                      {pad(val)}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: "#555",
                        letterSpacing: "0.1em",
                        marginTop: 3,
                      }}
                    >
                      {["GIỜ", "PHÚT", "GIÂY"][i]}
                    </div>
                  </div>
                  {i < 2 && (
                    <span
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: 28,
                        color: "#333",
                        paddingBottom: 12,
                      }}
                    >
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            height: 2,
            background: "linear-gradient(90deg, #ef4444 0%, transparent 60%)",
          }}
        />
      </header>

      {/* ── MAIN CONTENT ── */}
      <main
        style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px 60px" }}
      >
        {/* Sub header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 28,
          }}
        >
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#555",
              letterSpacing: "0.08em",
            }}
          >
            {products.filter((p) => p.flashSaleStock > 0).length} SẢN PHẨM CÒN
            HÀNG
          </h2>
          <span style={{ fontSize: 12, color: "#444" }}>
            Giới hạn 2 sản phẩm / người
          </span>
        </div>

        {/* Grid sản phẩm */}
        {products.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              color: "#555",
              padding: "80px 0",
              fontSize: 16,
            }}
          >
            😢 Không có sản phẩm nào
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {products.map((p) => (
              <div key={p.id} className="card-anim">
                <ProductCard
                  product={p}
                  onOrder={handleOrder}
                  loading={loading}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid #1a1a1a",
          padding: "20px 40px",
          textAlign: "center",
        }}
      >
        <p style={{ fontSize: 12, color: "#444", letterSpacing: "0.05em" }}>
          ⚡ Flash Sale · Áp dụng đến hết hàng hoặc hết thời gian · Không áp
          dụng cùng khuyến mãi khác
        </p>
      </footer>
    </div>
  );
}

export default FlashSaleList;
