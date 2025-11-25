// src/components/Toast.jsx

let timer = null;

export function showToast(message, type = "info") {
  // eski toastlarni o'chirish
  document.querySelectorAll(".custom-toast").forEach(t => t.remove());
  if (timer) clearTimeout(timer);

  const toast = document.createElement("div");
  toast.className = "custom-toast";
  toast.textContent = message;

  const colors = {
    success: "#22c55e",
    error: "#ef4444",
    warning: "#f59e0b",
    info: "#a78bfa"
  };

  toast.style.cssText = `
    position: fixed;
    top: 30px;
    right: 30px;
    min-width: 320px;
    padding: 18px 24px;
    background: ${colors[type] || "#a78bfa"};
    color: white;
    border-radius: 16px;
    font-weight: 600;
    font-size: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    z-index: 99999;
    transform: translateX(400px);
    transition: all 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  `;

  document.body.appendChild(toast);

  setTimeout(() => toast.style.transform = "translateX(0)", 100);

  timer = setTimeout(() => {
    toast.style.transform = "translateX(400px)";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}