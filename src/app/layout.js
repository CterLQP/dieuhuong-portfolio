import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata = {
  title: "Portfolio Dieu Huong Doan",
  description:
    "Portfolio de Dieu Huong Doan — Étudiante en Économie & Analyse des Données à Saint-Etienne school of economics.",
  icons: {
    icon:
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='10' fill='%238b4513'/><rect x='20' y='60' width='15' height='20' fill='white'/><rect x='42' y='40' width='15' height='40' fill='white'/><rect x='64' y='20' width='15' height='60' fill='white'/></svg>",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
