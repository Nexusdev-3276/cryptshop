import type { Metadata } from "next";
import Link from "next/link";
import { Catalog } from "@/components/catalog";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Souris et claviers esports, casques, micros, manettes, écrans, composants PC et PC assemblés. Matériel neuf en stock, paiement en Bitcoin, Ethereum ou Solana.",
  alternates: { canonical: "/boutique" },
};

export default async function BoutiquePage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string; q?: string }>;
}) {
  const { categorie, q } = await searchParams;

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <Link href="/">Accueil</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Boutique</span>
      </nav>
      <header className="page-head">
        <p className="eyebrow">Catalogue</p>
        <h1>Boutique</h1>
        <p>
          Périphériques esports, audio, écrans, composants PC, manettes et configurations assemblées.
          Stock en Belgique, expédition vers la France, la Suisse et le Canada.
        </p>
      </header>

      <Catalog products={products} initialCategory={categorie} initialQuery={q ?? ""} />
    </div>
  );
}
