import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/Mycomponents/Navbar/Navbar";
import Footer from "@/Mycomponents/Footer/Footer";
import "../../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
import toast, { Toaster } from 'react-hot-toast';
import Cartcontexprovider from "@/Context/Cartcontext";
import Mysessionprovider from "@/Mycomponents/Sessionprovider/Mysessionprovider";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shop mart",
  description: "Discover the latest technology, fashion, and lifestyle products.Quality guaranteed with fast shipping and excellent customer service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Mysessionprovider>
          <Cartcontexprovider>
            <Navbar/>
            {children}
            <Toaster />
            <Footer/>
          </Cartcontexprovider>
        </Mysessionprovider>


      </body>
    </html>
  );
}
