import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

document.title = "Grupo FBN - Seguros Empresariais";

createRoot(document.getElementById("root")!).render(<App />);
