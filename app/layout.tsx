import type { Metadata } from "next";
import { Great_Vibes } from "next/font/google";
import "./globals.css";
import NavMenu from "@/app/componentes/nave-menu/nav-menu";

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Agenda de atendimentos com lembretes e promoções pelo WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={greatVibes.variable}>
      <body>
        <NavMenu />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
