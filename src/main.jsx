import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const PLACEHOLDER_IMAGE = "/images/skin-care-placeholder.svg";

const attachImageFallbacks = () => {
  if (window.__imageFallbacksAttached) return;
  window.__imageFallbacksAttached = true;

  document.addEventListener(
    "error",
    (event) => {
      const target = event.target;

      if (target instanceof HTMLImageElement) {
        const currentSrc = target.currentSrc || target.src;

        if (
          !currentSrc.includes(PLACEHOLDER_IMAGE) &&
          target.dataset.fallbackApplied !== "true"
        ) {
          target.dataset.fallbackApplied = "true";
          target.src = PLACEHOLDER_IMAGE;
        }
      }
    },
    true,
  );
};

attachImageFallbacks();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
