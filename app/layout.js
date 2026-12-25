import "./globals.css";

export const metadata = {
  title: "BAIXADA GAMES | Loja de jogos para PC",
  description: "Sua loja de jogos para PC."
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}