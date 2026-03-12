function Toast({ message, type, onClose }) {
  if (!message) return null;
  const ok = type === "success";
  return (
    <div
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 18px",
        borderRadius: 12,
        background: ok ? "#052e16" : "#2d0a0a",
        border: `1px solid ${ok ? "#16a34a" : "#ef4444"}`,
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        animation: "slideIn 0.3s ease both",
        minWidth: 300,
        maxWidth: 380,
      }}
    >
      <span style={{ fontSize: 22 }}>{ok ? "✅" : "❌"}</span>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: "0.05em",
            color: ok ? "#4ade80" : "#f87171",
          }}
        >
          {ok ? "ĐẶT HÀNG THÀNH CÔNG" : "ĐẶT HÀNG THẤT BẠI"}
        </div>
        <div style={{ fontSize: 13, color: "#aaa", marginTop: 2 }}>
          {message}
        </div>
      </div>
      <button
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          color: "#555",
          cursor: "pointer",
          fontSize: 18,
          lineHeight: 1,
        }}
      >
        ✕
      </button>
    </div>
  );
}
export default Toast;
