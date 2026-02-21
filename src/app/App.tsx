import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, CakeSlice, IceCream2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { pudingItems, boluItems, cookieItems, MenuItem } from "./data";
import { Card } from "./components/ui/card";

// Simple decorative SVG component for background
const OrganicShape = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      fill="currentColor"
      d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,70.6,32.2C59,42.9,47.1,51.4,34.7,59.3C22.3,67.2,9.4,74.5,-2.9,79.5C-15.2,84.5,-26.9,87.2,-37.7,83.3C-48.5,79.4,-58.4,68.9,-67.2,57.1C-76,45.3,-83.7,32.2,-85.9,18.3C-88.1,4.4,-84.8,-10.3,-77.4,-23.1C-70,-35.9,-58.5,-46.8,-46.3,-54.6C-34.1,-62.4,-21.2,-67.1,-7.8,-69.8C5.6,-72.5,18.9,-73.2,30.5,-83.6"
      transform="translate(100 100)"
    />
  </svg>
);

const LeafShape = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 21c0-8.8 7.2-16 16-16h4" />
    <path d="M18 5c0 8.8-7.2 16-16 16v-4" />
    <path d="M12 11c2.7-2.7 7-2.7 9.7 0" />
  </svg>
);

const formatPrice = (price: number) => {
  return `Rp. ${price.toLocaleString("id-ID")}`;
};

const MenuItemRow = ({ item }: { item: MenuItem }) => {
  if (item.variants) {
    return (
      <div className="py-3 border-b border-[#D7CCC8]/50 last:border-0">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="font-bold text-[#5D4037] text-lg">{item.name}</h3>
        </div>
        <div className="pl-4 space-y-1">
          {item.variants.map((variant, idx) => (
            <div key={idx} className="flex justify-between text-sm md:text-base">
              <span className="text-[#8D6E63] italic">{variant.size}</span>
              <span className="font-semibold text-[#5D4037]">
                {formatPrice(variant.price)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-3 flex justify-between items-baseline border-b border-[#D7CCC8]/50 last:border-0 hover:bg-[#FAF5F0] transition-colors rounded px-2 -mx-2">
      <h3 className="font-bold text-[#5D4037] text-lg">{item.name}</h3>
      <span className="font-semibold text-[#5D4037] whitespace-nowrap ml-4">
        {item.priceRange
          ? `Rp ${item.priceRange}`
          : item.price
          ? formatPrice(item.price)
          : "-"}
      </span>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"cookies" | "bolu" | "puding">("cookies");

  const categories = [
    {
      id: "cookies",
      label: "Kue Kering",
      icon: Cookie,
      items: cookieItems,
      description: "Toples 800 ML",
    },
    {
      id: "bolu",
      label: "Bolu & Cake",
      icon: CakeSlice,
      items: boluItems,
      description: "Aneka Bolu & Cake Lezat",
    },
    {
      id: "puding",
      label: "Puding",
      icon: IceCream2,
      items: pudingItems,
      description: "Dessert Puding Segar",
    },
  ];

  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-['Lato'] relative overflow-x-hidden selection:bg-[#8D6E63] selection:text-white">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <OrganicShape className="absolute -top-20 -left-20 w-96 h-96 text-[#EFEBE9] opacity-70 rotate-12" />
        <OrganicShape className="absolute top-1/3 -right-32 w-[500px] h-[500px] text-[#EFEBE9] opacity-60 -rotate-45" />
        <OrganicShape className="absolute -bottom-24 left-10 w-80 h-80 text-[#EFEBE9] opacity-80 rotate-90" />
        
        {/* Leaf accents similar to the image */}
        <LeafShape className="absolute top-10 left-10 w-32 h-32 text-[#8D6E63] opacity-20 -rotate-12" />
        <LeafShape className="absolute bottom-20 right-10 w-40 h-40 text-[#8D6E63] opacity-20 rotate-45 scale-x-[-1]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-black text-[#4E342E] mb-2 tracking-tight drop-shadow-sm">
            Mafelia
            <span className="block text-4xl md:text-5xl mt-1 text-[#5D4037]">
              Cake & Cookies
            </span>
          </h1>
          <div className="w-24 h-1 bg-[#8D6E63] mx-auto my-6 rounded-full opacity-80" />
          <h2 className="text-xl md:text-2xl font-bold text-[#6D4C41] tracking-widest uppercase bg-[#EFEBE9] inline-block px-6 py-2 rounded-full shadow-sm">
            Daftar Harga 2026
          </h2>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10 gap-2 md:gap-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={cn(
                "flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 font-bold text-sm md:text-base shadow-sm border-2",
                activeTab === cat.id
                  ? "bg-[#5D4037] text-[#FFFDF9] border-[#5D4037] shadow-lg scale-105"
                  : "bg-white text-[#8D6E63] border-[#D7CCC8] hover:bg-[#EFEBE9] hover:border-[#8D6E63]"
              )}
            >
              <cat.icon className="w-4 h-4 md:w-5 md:h-5" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-[#FFFDF9]/90 backdrop-blur-sm shadow-xl border border-[#D7CCC8] p-6 md:p-10 relative overflow-hidden">
              {/* Card Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#EFEBE9] rounded-bl-full -mr-10 -mt-10 opacity-50 z-0" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#EFEBE9] rounded-tr-full -ml-8 -mb-8 opacity-50 z-0" />

              <div className="relative z-10">
                <div className="flex justify-between items-end mb-8 border-b-2 border-[#5D4037] pb-4">
                  <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#4E342E]">
                    {activeCategory?.label}
                  </h2>
                  <span className="text-[#8D6E63] font-bold text-sm md:text-lg uppercase tracking-wider">
                    {activeCategory?.description}
                  </span>
                </div>

                <div className="space-y-1">
                  {activeCategory?.items.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <MenuItemRow item={item} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="font-['Playfair_Display'] text-[#6D4C41] italic text-lg mb-2">
            Terima kasih atas kepercayaan Anda
          </p>
          <div className="flex justify-center gap-2 text-[#8D6E63] text-sm">
            <span>•</span>
            <span>Homemade with Love</span>
            <span>•</span>
            <span>Premium Ingredients</span>
            <span>•</span>
          </div>
        </div>
      </div>
    </div>
  );
}
