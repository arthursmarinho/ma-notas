import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./providers/AuthProvider";

export const metadata: Metadata = {
  title: {
    default: "MA-Reviews",
    template: "%s · MA-Reviews",
  },
  description:
    "Guarde o que leu, viu e ouviu: estante, notas e fichas de livros, filmes, músicas e YouTube.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="flex min-h-full flex-col bg-white font-sans text-black antialiased">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
