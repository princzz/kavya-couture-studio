import saree from "@/assets/gallery/saree-cream-maroon.png";
import blouseMaroon from "@/assets/gallery/blouse-maroon.png";
import topPink from "@/assets/gallery/top-pink.png";
import longFrock from "@/assets/gallery/longfrock-pink.png";
import topCream from "@/assets/gallery/top-cream.jpg";
import blouseMaggam from "@/assets/gallery/blouse-maggam-green.jpeg";
import blouseSilk from "@/assets/gallery/blouse-silk-blue.jpeg";
import shopOpening1 from "@/assets/gallery/shop-opening-1.jpg";
import shopOpening2 from "@/assets/gallery/shop-opening-2.jpg";
import longFrockGreen from "@/assets/gallery/longfrock-green.jpg";
import lehengaPink from "@/assets/gallery/lehenga-pink.jpg";
import blouseMaggamPeach from "@/assets/gallery/blouse-maggam-peach.jpg";

export const CONTACT = {
  name: "Kavya Dresses",
  nameKn: "ಕಾವ್ಯ ಡ್ರೆಸ್ಸ್",
  phone: "8951722312",
  phoneDisplay: "+91 89517 22312",
  whatsapp: "918951722312",
  address:
    "22/1, 1st Main Road, Canara Bank Colony Road, Chandra Layout, Bengaluru, Karnataka 560072",
  addressLines: [
    "22/1, 1st Main Road,",
    "Canara Bank Colony Road,",
    "Chandra Layout,",
    "Bengaluru, Karnataka 560072",
  ],
  mapsQuery: encodeURIComponent(
    "Kavya Dresses, 22/1, 1st Main Road, Canara Bank Colony Road, Chandra Layout, Bengaluru, Karnataka 560072",
  ),
};

export function waLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES = [
  { src: saree, catKey: "cat.saree", alt: "Cream and maroon silk saree with gold zari border — silk saree blouse stitching in Bengaluru" },
  { src: blouseMaroon, catKey: "cat.blouse", alt: "Maroon designer blouse with gold hand work embroidery — designer blouse stitching" },
  { src: longFrock, catKey: "cat.longfrock", alt: "Pink embroidered long frock gown — long frock stitching in Bengaluru" },
  { src: blouseMaggam, catKey: "cat.bridal", alt: "Green bridal blouse with maggam and aari work — bridal blouse stitching" },
  { src: topPink, catKey: "cat.top", alt: "Pink designer ladies top with pintuck detailing — ladies top stitching" },
  { src: blouseSilk, catKey: "cat.blouse", alt: "Silk saree blouse with gold embroidery — silk saree blouse tailoring" },
];

export type ServiceItem = { key: string; en: string; kn: string; icon: string };

export const SERVICES: ServiceItem[] = [
  { key: "blouse", en: "Blouse Stitching", kn: "ಬ್ಲೌಸ್ ಹೊಲಿಗೆ", icon: "Shirt" },
  { key: "designer-blouse", en: "Designer Blouse", kn: "ಡಿಸೈನರ್ ಬ್ಲೌಸ್", icon: "Sparkles" },
  { key: "hand-work", en: "Hand Work", kn: "ಹ್ಯಾಂಡ್ ವರ್ಕ್", icon: "Hand" },
  { key: "machine-work", en: "Machine Work", kn: "ಮಶೀನ್ ವರ್ಕ್", icon: "Settings" },
  { key: "lehenga", en: "Lehenga Stitching", kn: "ಲೆಹೆಂಗಾ ಹೊಲಿಗೆ", icon: "Crown" },
  { key: "langa-blouse", en: "Langa Blouse", kn: "ಲಂಗಾ ಬ್ಲೌಸ್", icon: "Flower2" },
  { key: "long-frock", en: "Long Frock", kn: "ಲಾಂಗ್ ಫ್ರಾಕ್", icon: "PersonStanding" },
  { key: "saree-pico", en: "Saree Pico", kn: "ಸೀರೆ ಪಿಕೊ", icon: "Scissors" },
  { key: "saree-fall", en: "Saree Fall", kn: "ಸೀರೆ ಫಾಲ್", icon: "Layers" },
  { key: "alterations", en: "Alterations", kn: "ಆಲ್ಟರೇಶನ್", icon: "Ruler" },
  { key: "chudidar", en: "Chudidar Stitching", kn: "ಚೂಡಿದಾರ್ ಹೊಲಿಗೆ", icon: "Shirt" },
  { key: "kids", en: "Kids Dress Stitching", kn: "ಮಕ್ಕಳ ಉಡುಪು ಹೊಲಿಗೆ", icon: "Baby" },
  { key: "custom", en: "Custom Stitching", kn: "ಕಸ್ಟಮ್ ಹೊಲಿಗೆ", icon: "Wand2" },
  { key: "bridal", en: "Bridal Wear", kn: "ವಧು ಉಡುಪು", icon: "Gem" },
  { key: "designer-dress", en: "Designer Dresses", kn: "ಡಿಸೈನರ್ ಡ್ರೆಸ್", icon: "Star" },
  { key: "kurti", en: "Kurti Stitching", kn: "ಕುರ್ತಿ ಹೊಲಿಗೆ", icon: "Shirt" },
  { key: "silk-blouse", en: "Silk Saree Blouse", kn: "ಸಿಲ್ಕ್ ಸೀರೆ ಬ್ಲೌಸ್", icon: "Sparkle" },
  { key: "embroidery", en: "Embroidery", kn: "ಎಂಬ್ರಾಯ್ಡರಿ", icon: "Flower" },
  { key: "aari", en: "Aari Work", kn: "ಆರಿ ವರ್ಕ್", icon: "Feather" },
  { key: "maggam", en: "Maggam Work", kn: "ಮಗ್ಗಂ ವರ್ಕ್", icon: "Gem" },
  { key: "festival", en: "Festival Wear", kn: "ಹಬ್ಬದ ಉಡುಪು", icon: "PartyPopper" },
  { key: "wedding", en: "Wedding Wear", kn: "ಮದುವೆ ಉಡುಪು", icon: "HeartHandshake" },
];

export type GalleryItem = {
  src: string;
  cat: string;
  titleEn: string;
  titleKn: string;
  alt: string;
};

export const GALLERY: GalleryItem[] = [
  { src: saree, cat: "Blouse", titleEn: "Silk Saree Blouse", titleKn: "ಸಿಲ್ಕ್ ಸೀರೆ ಬ್ಲೌಸ್", alt: "Cream maroon silk saree with matching designer blouse — silk saree blouse stitching Bengaluru" },
  { src: blouseMaroon, cat: "Blouse", titleEn: "Designer Hand Work Blouse", titleKn: "ಡಿಸೈನರ್ ಹ್ಯಾಂಡ್ ವರ್ಕ್ ಬ್ಲೌಸ್", alt: "Maroon designer blouse with gold hand work — custom blouse stitching" },
  { src: blouseMaggam, cat: "Bridal", titleEn: "Bridal Maggam Blouse", titleKn: "ವಧು ಮಗ್ಗಂ ಬ್ಲೌಸ್", alt: "Green bridal blouse with maggam aari work — bridal blouse stitching Bengaluru" },
  { src: blouseSilk, cat: "Bridal", titleEn: "Silk Bridal Blouse", titleKn: "ಸಿಲ್ಕ್ ವಧು ಬ್ಲೌಸ್", alt: "Blue silk bridal saree blouse with gold embroidery — wedding blouse tailoring" },
  { src: longFrock, cat: "Long Frock", titleEn: "Embroidered Long Frock", titleKn: "ಎಂಬ್ರಾಯ್ಡರಿ ಲಾಂಗ್ ಫ್ರಾಕ್", alt: "Pink embroidered long frock gown — long frock stitching Bengaluru" },
  { src: topPink, cat: "Kurti", titleEn: "Pintuck Designer Top", titleKn: "ಡಿಸೈನರ್ ಟಾಪ್", alt: "Pink designer ladies top kurti — kurti stitching Bengaluru" },
  { src: topCream, cat: "Kurti", titleEn: "Cotton Designer Top", titleKn: "ಕಾಟನ್ ಡಿಸೈನರ್ ಟಾಪ್", alt: "Cream cotton designer top with gota detailing — ladies top tailoring" },
  { src: topPink, cat: "Alterations", titleEn: "Perfect Fit Alteration", titleKn: "ಪರಿಪೂರ್ಣ ಆಲ್ಟರೇಶನ್", alt: "Alteration and refitting services for ladies wear Bengaluru" },
  { src: shopOpening1, cat: "All", titleEn: "Kavya Couture Studio Pooja", titleKn: "ಕಾವ್ಯ ಕೌಚರ್ ಸ್ಟುಡಿಯೋ ಪೂಜೆ", alt: "Kavya Couture Studio Pooja and Opening" },
  { src: shopOpening2, cat: "All", titleEn: "Kavya Couture Studio Opening", titleKn: "ಕಾವ್ಯ ಕೌಚರ್ ಸ್ಟುಡಿಯೋ ಉದ್ಘಾಟನೆ", alt: "Kavya Couture Studio Opening Ceremony" },
  { src: longFrockGreen, cat: "Long Frock", titleEn: "Green Designer Long Frock", titleKn: "ಹಸಿರು ಡಿಸೈನರ್ ಲಾಂಗ್ ಫ್ರಾಕ್", alt: "Green elegant designer long frock gown" },
  { src: lehengaPink, cat: "Bridal", titleEn: "Pink Pleated Lehenga", titleKn: "ಗುಲಾಬಿ ಬಣ್ಣದ ಲೆಹೆಂಗಾ", alt: "Light pink peach pleated lehenga with blouse" },
  { src: blouseMaggamPeach, cat: "Bridal", titleEn: "Peach Maggam Work Blouse", titleKn: "ಪೀಚ್ ಮಗ್ಗಂ ವರ್ಕ್ ಬ್ಲೌಸ್", alt: "Peach designer blouse with heavy maggam work" },
];

export type DesignItem = {
  src: string;
  titleEn: string;
  titleKn: string;
  tags: string[];
  alt: string;
};

export const DESIGNS: DesignItem[] = [
  { src: blouseMaroon, titleEn: "Boat Neck Designer Blouse", titleKn: "ಬೋಟ್ ನೆಕ್ ಡಿಸೈನರ್ ಬ್ಲೌಸ್", tags: ["boat neck", "designer blouse", "hand work", "blouse"], alt: "Boat neck designer blouse with gold hand work" },
  { src: blouseMaggam, titleEn: "Bridal Maggam Blouse", titleKn: "ವಧು ಮಗ್ಗಂ ಬ್ಲೌಸ್", tags: ["bridal blouse", "maggam", "aari", "princess cut", "blouse"], alt: "Bridal maggam work blouse princess cut" },
  { src: blouseSilk, titleEn: "Silk Saree Blouse", titleKn: "ಸಿಲ್ಕ್ ಸೀರೆ ಬ್ಲೌಸ್", tags: ["silk saree blouse", "embroidery", "blouse"], alt: "Silk saree blouse with embroidery" },
  { src: longFrock, titleEn: "Long Frock", titleKn: "ಲಾಂಗ್ ಫ್ರಾಕ್", tags: ["long frock", "gown", "designer dress"], alt: "Embroidered long frock gown" },
  { src: topPink, titleEn: "Princess Cut Top", titleKn: "ಪ್ರಿನ್ಸೆಸ್ ಕಟ್ ಟಾಪ್", tags: ["princess cut", "top", "kurti"], alt: "Princess cut designer top" },
  { src: saree, titleEn: "Silk Saree with Blouse", titleKn: "ಸಿಲ್ಕ್ ಸೀರೆ ಬ್ಲೌಸ್", tags: ["saree", "silk saree blouse", "blouse"], alt: "Silk saree with matching blouse" },
  { src: topCream, titleEn: "Boat Neck Cotton Top", titleKn: "ಬೋಟ್ ನೆಕ್ ಕಾಟನ್ ಟಾಪ್", tags: ["boat neck", "top", "kurti"], alt: "Boat neck cotton designer top" },
];

export const GALLERY_CATS = [
  "All",
  "Blouse",
  "Bridal",
  "Long Frock",
  "Kurti",
  "Alterations",
] as const;

export const TESTIMONIALS = [
  { name: "Anitha R.", area: "Chandra Layout", text: "The designer blouse fitting was absolutely perfect. Best ladies tailor in Bengaluru!", rating: 5 },
  { name: "Priya S.", area: "Vijayanagar", text: "Got my bridal blouse with maggam work done here. Everyone complimented the finishing.", rating: 5 },
  { name: "Lakshmi M.", area: "Canara Bank Colony", text: "Quick alterations and beautiful hand work. Very affordable and on time.", rating: 5 },
  { name: "Deepa K.", area: "Nagarabhavi", text: "I showed a photo and they stitched the exact same long frock. Love it!", rating: 5 },
  { name: "Suma H.", area: "Chandra Layout", text: "Silk saree blouse turned out stunning. Highly recommend for designer stitching.", rating: 5 },
  { name: "Reshma T.", area: "Basaveshwaranagar", text: "Kids dresses and my kurtis — all stitched beautifully. Friendly and skilled tailors.", rating: 5 },
];
