// 앱 진입 파일: 브라우저에서 가장 먼저 실행되어 App 화면을 렌더링합니다.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
