export interface Product {
  id: string; // used in URL, e.g. /products/d1
  name: string;
  description: string;
  capacityLiters: number;
  priceRSD: number;
  features: string[];
  images: string[]; // paths into src/assets/images; empty until real photos are added
}

export const products: Product[] = [
  {
    id: "d1",
    name: "AquaWarm Pro",
    description:
      "Aparat za vodu sa toplom i hladnom vodom, idealan za kancelarije i domaćinstva.",
    capacityLiters: 12,
    priceRSD: 24990,
    features: ["Topla i hladna voda", "Dečija brava", "Kompresorsko hlađenje"],
    images: [],
  },
  {
    id: "d2",
    name: "ChillPoint Mini",
    description: "Kompaktan aparat samo za hladnu vodu, pogodan za manje prostore.",
    capacityLiters: 8,
    priceRSD: 15990,
    features: ["Samo hladna voda", "Tih rad", "Kompaktne dimenzije"],
    images: [],
  },
  {
    id: "d3",
    name: "TableTop Flow",
    description: "Stoni aparat za vodu, jednostavan za instalaciju i održavanje.",
    capacityLiters: 5,
    priceRSD: 11990,
    features: ["Stoni model", "Topla i hladna voda", "LED indikator"],
    images: [],
  },
  {
    id: "d4",
    name: "FloorMaster XL",
    description: "Aparat na postolju velikog kapaciteta za veće timove i prostorije.",
    capacityLiters: 20,
    priceRSD: 32990,
    features: ["Veliki kapacitet", "Topla, hladna i sobna voda", "Dečija brava"],
    images: [],
  },
];
