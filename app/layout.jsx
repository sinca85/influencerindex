import "./globals.css";

export const metadata = {
  title: "Influencer Index",
  description: "Directorio local de creadores e influencers por ciudad, rubro y red social.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
