import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"InvestWise Learn", description:"Learn Indian stock market and investing fundamentals." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }