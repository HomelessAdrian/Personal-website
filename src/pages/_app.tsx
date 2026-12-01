import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Open_Sans } from "next/font/google";
import Background from "@/components/Background/Background";
import Cursor from "@/components/Cursor/Cursor";

const openSans = Open_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={openSans.variable}>
      <Background />
      <Component {...pageProps} />
      <Cursor />
    </div>
  );
}
