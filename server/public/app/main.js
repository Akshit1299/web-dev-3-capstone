import { jsx } from "react/jsx-runtime";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.js";
import { AuthProvider } from "./context/AuthContext.js";
import { ToastProvider } from "./context/ToastContext.js";
ReactDOM.createRoot(document.getElementById("root")).render(
  jsx(React.StrictMode, { children: jsx(BrowserRouter, { children: jsx(ToastProvider, { children: jsx(AuthProvider, { children: jsx(App, {}) }) }) }) })
);
