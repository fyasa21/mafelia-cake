export type PriceVariant = {
  size: string;
  price: number;
};

export type MenuItem = {
  name: string;
  price?: number;
  priceRange?: string;
  variants?: PriceVariant[];
};

export const pudingItems: MenuItem[] = [
  { name: "Puding Milo", price: 300000 },
  {
    name: "Puding Oreo",
    variants: [
      { size: "Besar", price: 225000 },
      { size: "Sedang", price: 115000 },
      { size: "Kecil", price: 75000 },
    ],
  },
  { name: "Puding Buah", price: 175000 },
  { name: "Puding Gula Merah", price: 100000 },
  { name: "Puding Lumut Pandan", price: 135000 },
  {
    name: "Puding Silky",
    variants: [
      { size: "Besar", price: 150000 },
      { size: "Sedang", price: 80000 },
    ],
  },
];

export const boluItems: MenuItem[] = [
  { name: "Bolu Gula Merah", price: 100000 },
  { name: "Cake Potong Toping", price: 250000 },
  {
    name: "Bolu Karamel",
    variants: [
      { size: "Besar", price: 90000 },
      { size: "Sedang", price: 50000 },
    ],
  },
  {
    name: "Bolu Pisang",
    variants: [
      { size: "Besar", price: 75000 },
      { size: "Sedang", price: 35000 },
      { size: "Kecil", price: 25000 },
    ],
  },
  {
    name: "Bolu Ketan Keju Lumer",
    variants: [
      { size: "Besar", price: 100000 },
      { size: "Sedang", price: 50000 },
      { size: "Kecil", price: 25000 },
    ],
  },
  {
    name: "Bolu Jadul",
    variants: [
      { size: "Besar", price: 80000 },
      { size: "Sedang", price: 40000 },
    ],
  },
  {
    name: "Brownies Sekat",
    variants: [
      { size: "Isi 25", price: 100000 },
      { size: "Isi 36", price: 200000 },
    ],
  },
  {
    name: "Adas",
    variants: [
      { size: "Besar", price: 70000 },
      { size: "Sedang", price: 35000 },
    ],
  },
  { name: "Bolen, Banana, Cheese Roll", price: 52500 },
  { name: "Kue Nampan", priceRange: "30.000 - 125.000" },
  { name: "Marmer Cake", price: 135000 },
];

export const cookieItems: MenuItem[] = [
  { name: "Katengel", price: 90000 },
  { name: "Chocochip Cookies", price: 75000 },
  { name: "Nastar Klepon", price: 90000 },
  { name: "Nastar Nanas", price: 90000 },
  { name: "Nastar Coklat", price: 85000 },
  { name: "Nastar Kurma", price: 80000 },
  { name: "Thumprint Chocolate", price: 80000 },
  { name: "Thumprint Blueberry", price: 80000 },
  { name: "Thumprint Strawberry", price: 80000 },
  { name: "Bulan Sabit", price: 75000 },
  { name: "Choco Stik", price: 85000 },
  { name: "Milky Nestum", price: 90000 },
  { name: "Nestum Cookies", price: 75000 },
  { name: "Sagu Keju", price: 80000 },
  { name: "Brownies Cookies", price: 75000 },
  { name: "Putri Salju", price: 75000 },
  { name: "Red Velvet", price: 85000 },
  { name: "Lidah Kucing", price: 75000 },
  { name: "Choco Rain", price: 75000 },
  { name: "Palm Sugar", price: 80000 },
  { name: "Kue Kacang", price: 70000 },
  { name: "Double Chocolate Ball", price: 90000 },
  { name: "Choco Sprinkles Cookies", price: 75000 },
  { name: "Almond Choconut Cookies", price: 75000 },
  { name: "Choconut Thumprint Cookies", price: 75000 },
  { name: "Semprit", price: 65000 },
  { name: "Florentina", price: 80000 },
];
