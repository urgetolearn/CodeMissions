import "./globals.css";
import Header from "@/components/Header";
import { JetBrains_Mono, Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display"
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata = {
  title: "CodeMissions",
  description: "Learn Coding by Solving Real Engineering Problems"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${jetbrains.variable}`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
