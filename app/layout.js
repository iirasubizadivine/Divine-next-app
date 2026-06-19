import "./globals.css";
import Nav from "./components/Nav";

export const metadata = {
  title: "My fan page",
  description: "A page about the things i love",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav/>
        {children}
        <footer style={{ marginTop: "3rem", textAlign: "center", color: "#888" }}>
          Built with Next.js 💙
        </footer>
        </body>
    </html>
  );

}
