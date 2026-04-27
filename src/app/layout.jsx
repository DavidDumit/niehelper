import "./globals.css";

export const metadata = {
  title: "NIE Guide · IE Madrid & Segovia",
  description:
    "Independent guidance for IE University students navigating the NIE process in Madrid and Segovia. Sin pánico.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
