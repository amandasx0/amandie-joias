import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google";
import "./globals.css";

const PlayfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const RobotoSans = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amandiê Jóias",
  description: "A Amandiê Joias nasceu da paixão por criar peças que realçam a beleza natural de cada mulher. Cada semijoia é cuidadosamente selecionada para oferecer elegância, qualidade e sofisticação que você merece.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${PlayfairDisplay.variable} ${RobotoSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
