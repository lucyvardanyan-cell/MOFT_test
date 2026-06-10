
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import { LanguageProvider } from "./app/context/LanguageContext";
  import { NotificationsProvider } from "./app/context/NotificationsContext";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(
    <LanguageProvider>
      <NotificationsProvider>
        <App />
      </NotificationsProvider>
    </LanguageProvider>
  );
