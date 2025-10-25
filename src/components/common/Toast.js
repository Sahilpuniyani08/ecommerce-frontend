import { toast } from "react-hot-toast";

// ✅ Show success toast
export const showSuccess = (message) => {
  toast.success(message, {
    duration: 2000,
    position: "top-center",
    style: {
      borderRadius: "8px",
      background: "#4BB543",
      color: "#fff",
      padding: "10px 15px",
      fontWeight: "500",
    },
  });
};

// ✅ Show error toast
export const showError = (message) => {
  toast.error(message, {
    duration: 2000,
    position: "top-center",
    style: {
      borderRadius: "8px",
      background: "#FF4C4C",
      color: "#fff",
      padding: "10px 15px",
      fontWeight: "500",
    },
  });
};
