import { Familjen_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

const grotesk = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata = {
  title: "Shanmugapriya M | Assistant Professor, Computer Science and Engineering",
  description:
    "Assistant Professor at Mohamed Sathak Engineering College, Kilakarai. Teaches programming and data structures; Ph.D. scholar in cloud security.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
