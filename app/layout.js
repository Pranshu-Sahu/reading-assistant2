import "./globals.css";

export const metadata = {
  title: "Reading Assistant",
  description:
    "A beginner-friendly reading assistant layout built with Next.js and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
