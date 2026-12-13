import "./globals.css";

export const metadata = {
  title: "Chua Shi Hong | Software Engineer",
  description: "Software Engineer in Singapore: web applications, databases and AWS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
