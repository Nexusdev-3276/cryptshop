export const SITE = {
  name: "Cryptshop",
  legalName: "Cryptshop",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@cryptshop.store",
  country: "Belgique",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cryptshop.vercel.app",
  description:
    "Périphériques esports, audio, écrans, composants PC, manettes et PC assemblés. Matériel neuf, payé en Bitcoin, Ethereum ou Solana. Livraison en France, Belgique, Suisse et Canada.",
};

export const NAV = [
  { href: "/boutique", label: "Boutique" },
  { href: "/boutique?categorie=souris", label: "Souris" },
  { href: "/boutique?categorie=claviers", label: "Claviers" },
  { href: "/boutique?categorie=audio", label: "Audio" },
  { href: "/boutique?categorie=streaming", label: "Streaming" },
  { href: "/boutique?categorie=ecrans", label: "Écrans" },
  { href: "/boutique?categorie=composants", label: "Composants" },
  { href: "/boutique?categorie=pc", label: "PC assemblés" },
  { href: "/boutique?categorie=cartes", label: "Cartes Steam" },
  { href: "/paiement", label: "Paiement crypto" },
  { href: "/compte", label: "Compte" },
];
