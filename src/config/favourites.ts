export type FavouriteProduct = {
  id: string;
  name: string;
  variant?: string;
  photoPath: string;
  affiliateUrl?: string;
};

// Add each product photo under public/images/products and set affiliateUrl
// when you have a personalised link for that product.
export const favouriteProducts: FavouriteProduct[] = [
  { id: "ironmode-ey-crop", name: "IronMode EY Crop T-Shirt", variant: "Black", photoPath: "/images/products/ironmode-ey-crop.jpg", affiliateUrl: "https://prozis.com/25BQt" },
  { id: "musefit-leggings", name: "MuseFit Mid-Waist Leggings", variant: "Princess Blue", photoPath: "/images/products/musefit-leggings.jpg", affiliateUrl: "https://prozis.com/25BP7" },
  { id: "billion-protein-bar", name: "Billion Protein Bar", variant: "Peanut & White Chocolate", photoPath: "/images/products/billion-protein-bar.jpg", affiliateUrl: "https://prozis.com/25BQn" },
  { id: "clear-whey-isolate", name: "Clear Whey Isolate", variant: "Peach Ice Tea", photoPath: "/images/products/clear-whey-isolate.jpg", affiliateUrl: "https://prozis.com/25BQh" },
  { id: "big-shot-pre-workout", name: "Big Shot Pre-Workout", variant: "Fiery Raspberry", photoPath: "/images/products/big-shot-pre-workout.webp", affiliateUrl: "https://prozis.com/25BQb" },
  { id: "peanut-butter", name: "Peanut Butter", variant: "Smooth", photoPath: "/images/products/peanut-butter.jpg", affiliateUrl: "https://prozis.com/25BQ5" },
  { id: "oat-porridge", name: "Oat Porridge", variant: "Quick 1-minute", photoPath: "/images/products/oat-porridge.jpg", affiliateUrl: "https://prozis.com/25BPV" },
  { id: "h2o-good-night", name: "H2O Good Night", variant: "Strawberry Banana", photoPath: "/images/products/h2o-good-night.jpg", affiliateUrl: "https://prozis.com/25BPJ" },
  { id: "pancake-protein", name: "Pancake + Protein", variant: "Chocolate Chip", photoPath: "/images/products/pancake-protein.jpg", affiliateUrl: "https://prozis.com/25BPC" },
];
