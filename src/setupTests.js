import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// بعد از هر تست، همه‌چیز پاک شود
afterEach(() => {
  cleanup();
  localStorage.clear();
});