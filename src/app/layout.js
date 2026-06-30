import "./globals.css";

export const metadata = {
  title: "GameGenesis Studio",
  description: "Custom Game Development Studio for Gen-Z",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
