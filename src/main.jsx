import React from "react";
import { createRoot } from "react-dom/client";
import StateManagementDemo from "../Main.jsx";
import "./styles.css";

const root = document.getElementById("root");
createRoot(root).render(<StateManagementDemo />);
