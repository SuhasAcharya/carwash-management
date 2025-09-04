import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Moto Wash - Car Wash Loyalty System",
  description: "Professional car wash service with loyalty program management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
