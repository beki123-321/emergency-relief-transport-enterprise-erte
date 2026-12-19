import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-inter antialiased">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
