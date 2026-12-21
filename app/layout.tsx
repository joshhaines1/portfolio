import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = "Josh Haines | Software Engineer";
const description =
  "Josh Haines is a software engineering student at Wisconsin Lutheran College with experience in full-stack development, cloud-native systems, enterprise software modernization, and AI evaluation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.joshhaines.dev"),
  title,
  description,
  icons: { icon: "/favicon.png" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: ["/images/headshot.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#18181a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable}`}>
      <body className="surface-dark font-sans text-[1.0625rem] leading-relaxed antialiased">
        {children}
      </body>
    </html>
  );
}
