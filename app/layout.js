import "./globals.css";
export const metadata = {
  title: "Maulana Assesment FE Level 2",
  description: "Maulana Assesment FE Level 2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
