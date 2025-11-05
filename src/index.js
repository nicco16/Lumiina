import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css";

/*
  Entry point: mounts the React App into #root.
*/
const root = createRoot(document.getElementById("root"));
root.render(<App />);
