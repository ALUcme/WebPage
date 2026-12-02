import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import GoBBack from "./components/goback/GoBack";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ALUcme",
  description: "Proyecto de la materia de Arquitectura de de computadoras",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={inter.className}>
      <body>
        <Header/>
        {children}
        <GoBBack/>
        <Footer/>
      </body>
    </html>
  );
}
