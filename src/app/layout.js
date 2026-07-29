import "./globals.css";

export const metadata = {
  title: "AI Document Assistant",
  description: "Chat with your documents using AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}