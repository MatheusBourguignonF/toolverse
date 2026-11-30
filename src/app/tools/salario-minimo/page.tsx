import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import MinimumSalaryClient from "./MinimumSalaryClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultar valor do salário mínimo atual | ToolVerse",
  description:
    "Consulte o valor do salário mínimo atual e veja o histórico de reajustes.",
  keywords: [
    "ferramenta",
    "online",
    "utilitário",
    "consultar valor do salário mínimo atual",
    "consultar histórico de reajustes do salário mínimo",
    "ferramenta de consulta de salário mínimo",
  ],
  openGraph: {
    title: "Consultar valor do salário mínimo atual | ToolVerse",
    description:
      "Consulte o valor do salário mínimo atual e veja o histórico de reajustes.",
    type: "website",
    url: "https://toolverse-phi.vercel.app/tools/salario-minimo",
    images: [
      {
        url: "/image/homepage.png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Consultar valor do salário mínimo atual | ToolVerse",
    description:
      "Consulte o valor do salário mínimo atual e veja o histórico de reajustes.",
    images: "/image/homepage.png",
  },

  alternates: {
    canonical: "https://toolverse-phi.vercel.app/tools/salario-minimo",
  },
};

export default function AlphabeticalOrder() {
  return (
    <div className="bg-linear-to-br min-h-screen flex flex-col from-[#0B1429] to-[#050B1A] font-inter">
      <Header page="tools" />

      <main className="flex-1 sm:p-10 flex flex-col gap-12 mb-20">
        <MinimumSalaryClient />
      </main>

      <Footer />
    </div>
  );
}
