import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <nav className="navbar">
          <a href="/">Login</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/logout" className="logout">
            Logout
          </a>
        </nav>

        {children}
      </body>
    </html>
  );
}
