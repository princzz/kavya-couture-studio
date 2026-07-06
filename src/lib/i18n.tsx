import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "kn";

type Dict = Record<string, string>;

const en: Dict = {
  // nav
  "nav.home": "Home",
  "nav.services": "Services",
  "nav.gallery": "Gallery",
  "nav.contact": "Contact",
  "nav.book": "Book Now",
  // language select
  "lang.title": "Choose Your Language",
  "lang.subtitle": "Select your preferred language to continue",
  "lang.en": "English",
  "lang.kn": "ಕನ್ನಡ",
  "lang.enSub": "Continue in English",
  "lang.knSub": "ಕನ್ನಡದಲ್ಲಿ ಮುಂದುವರಿಸಿ",
  // hero
  "hero.tag": "Premium Ladies Tailoring Boutique · Bengaluru",
  "hero.title1": "Premium Ladies Tailoring",
  "hero.title2": "Custom Stitching & Designer Blouses",
  "hero.sub": "Crafted with Perfection. Tailored for Elegance.",
  "hero.book": "Book Now",
  "hero.whatsapp": "WhatsApp",
  "hero.call": "Call",
  "hero.scroll": "Scroll to explore",
  // categories
  "cat.saree": "Saree",
  "cat.top": "Top",
  "cat.longfrock": "Long Frock",
  "cat.blouse": "Blouse",
  "cat.lehenga": "Lehenga",
  "cat.kurti": "Kurti",
  "cat.kids": "Kids Wear",
  "cat.bridal": "Bridal",
  "cat.alterations": "Alterations",
  "cat.all": "All",
  // design prompt
  "prompt.line1": "Bring Any Design…",
  "prompt.line2": "We'll Stitch It Perfectly.",
  "prompt.sub": "From a screenshot, a magazine cutout or a dream in your head — our expert ladies tailors in Bengaluru bring it to life with flawless fitting and finishing.",
  "prompt.cta": "Chat on WhatsApp",
  // services
  "services.eyebrow": "Our Craft",
  "services.title": "Ladies Tailoring Services",
  "services.sub": "Every stitch, hand-picked for perfection — from designer blouses to bridal wear.",
  "services.viewAll": "View all services",
  "services.showLess": "Show less",
  // promo
  "promo.eyebrow": "Handcrafted in Chandra Layout",
  "promo.title": "Designer Blouse & Chudidhar Hand Work",
  "promo.sub": "Specialist in intricate hand work, machine embroidery, aari and maggam designs.",
  // why
  "why.eyebrow": "Why Kavya Dresses",
  "why.title": "Why Choose Us",
  "why.sub": "Trusted by hundreds of women across Bengaluru for premium tailoring.",
  "why.fitting": "Perfect Fitting",
  "why.fittingD": "Precise measurements for a flawless, flattering fit every time.",
  "why.exp": "Experienced Tailors",
  "why.expD": "Skilled hands with years of designer stitching expertise.",
  "why.price": "Affordable Pricing",
  "why.priceD": "Premium craftsmanship at honest, transparent prices.",
  "why.design": "Latest Designs",
  "why.designD": "Trending necklines, cuts and patterns updated regularly.",
  "why.delivery": "Timely Delivery",
  "why.deliveryD": "On-time delivery, especially for weddings and festivals.",
  "why.finish": "Quality Finishing",
  "why.finishD": "Neat seams and premium finishing on every garment.",
  "why.satisfaction": "Customer Satisfaction",
  "why.satisfactionD": "Your happiness is stitched into everything we make.",
  // search
  "search.eyebrow": "Design Finder",
  "search.title": "Search Any Blouse or Dress Design",
  "search.sub": "Explore trending designs and send your favourite straight to WhatsApp for a quote.",
  "search.placeholder": "Search any blouse or dress design…",
  "search.empty": "No designs found. Try 'boat neck', 'bridal' or 'long frock'.",
  "search.enquire": "Enquire on WhatsApp",
  // gallery
  "gallery.eyebrow": "Portfolio",
  "gallery.title": "Our Work Gallery",
  "gallery.sub": "A glimpse of custom stitching, designer blouses and bridal wear crafted at our boutique.",
  // testimonials
  "test.eyebrow": "Happy Customers",
  "test.title": "What Our Clients Say",
  "test.sub": "Real love from women who trust us with their most special outfits.",
  // booking
  "book.eyebrow": "Appointment",
  "book.title": "Book Your Appointment",
  "book.sub": "Reserve a fitting slot — we'll confirm on WhatsApp.",
  "book.name": "Your Name",
  "book.phone": "Phone Number",
  "book.service": "Service",
  "book.servicePick": "Select a service",
  "book.date": "Preferred Date",
  "book.message": "Message",
  "book.msgPlaceholder": "Tell us about your design…",
  "book.submit": "Send on WhatsApp",
  // contact
  "contact.eyebrow": "Get in Touch",
  "contact.title": "Visit Our Boutique",
  "contact.sub": "Ladies tailoring shop in Chandra Layout, Canara Bank Colony, Bengaluru.",
  "contact.phone": "Phone",
  "contact.whatsapp": "WhatsApp",
  "contact.address": "Address",
  "contact.hours": "Opening Hours",
  "contact.hoursVal": "Mon – Sat: 10:00 AM – 8:30 PM · Sun: 10:00 AM – 2:00 PM",
  "contact.directions": "Get Directions",
  // footer
  "footer.about": "Premium ladies tailoring boutique in Bengaluru — designer blouses, bridal wear, custom stitching and expert alterations crafted with love.",
  "footer.quick": "Quick Links",
  "footer.services": "Services",
  "footer.reach": "Reach Us",
  "footer.rights": "All rights reserved.",
  "footer.made": "Crafted with care in Bengaluru.",
};

const kn: Dict = {
  "nav.home": "ಮುಖಪುಟ",
  "nav.services": "ಸೇವೆಗಳು",
  "nav.gallery": "ಗ್ಯಾಲರಿ",
  "nav.contact": "ಸಂಪರ್ಕ",
  "nav.book": "ಬುಕ್ ಮಾಡಿ",
  "lang.title": "ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
  "lang.subtitle": "ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ಇಷ್ಟದ ಭಾಷೆ ಆರಿಸಿ",
  "lang.en": "English",
  "lang.kn": "ಕನ್ನಡ",
  "lang.enSub": "Continue in English",
  "lang.knSub": "ಕನ್ನಡದಲ್ಲಿ ಮುಂದುವರಿಸಿ",
  "hero.tag": "ಪ್ರೀಮಿಯಂ ಲೇಡೀಸ್ ಟೈಲರಿಂಗ್ ಬೊಟೀಕ್ · ಬೆಂಗಳೂರು",
  "hero.title1": "ಪ್ರೀಮಿಯಂ ಲೇಡೀಸ್ ಟೈಲರಿಂಗ್",
  "hero.title2": "ಕಸ್ಟಮ್ ಹೊಲಿಗೆ ಮತ್ತು ಡಿಸೈನರ್ ಬ್ಲೌಸ್",
  "hero.sub": "ಪರಿಪೂರ್ಣತೆಯಿಂದ ರೂಪಿಸಲಾಗಿದೆ. ಸೊಬಗಿಗಾಗಿ ಹೊಲಿಯಲಾಗಿದೆ.",
  "hero.book": "ಬುಕ್ ಮಾಡಿ",
  "hero.whatsapp": "ವಾಟ್ಸ್ಆ್ಯಪ್",
  "hero.call": "ಕರೆ ಮಾಡಿ",
  "hero.scroll": "ಸ್ಕ್ರಾಲ್ ಮಾಡಿ",
  "cat.saree": "ಸೀರೆ",
  "cat.top": "ಟಾಪ್",
  "cat.longfrock": "ಲಾಂಗ್ ಫ್ರಾಕ್",
  "cat.blouse": "ಬ್ಲೌಸ್",
  "cat.lehenga": "ಲೆಹೆಂಗಾ",
  "cat.kurti": "ಕುರ್ತಿ",
  "cat.kids": "ಮಕ್ಕಳ ಉಡುಪು",
  "cat.bridal": "ವಧು ಉಡುಪು",
  "cat.alterations": "ಆಲ್ಟರೇಶನ್",
  "cat.all": "ಎಲ್ಲಾ",
  "prompt.line1": "ಯಾವುದೇ ಡಿಸೈನ್ ತನ್ನಿ…",
  "prompt.line2": "ನಾವು ಪರಿಪೂರ್ಣವಾಗಿ ಹೊಲಿಯುತ್ತೇವೆ.",
  "prompt.sub": "ಸ್ಕ್ರೀನ್‌ಶಾಟ್, ಮ್ಯಾಗಜೀನ್ ಚಿತ್ರ ಅಥವಾ ನಿಮ್ಮ ಕಲ್ಪನೆ — ನಮ್ಮ ಅನುಭವಿ ಲೇಡೀಸ್ ಟೈಲರ್‌ಗಳು ಅದನ್ನು ಪರಿಪೂರ್ಣ ಫಿಟ್ಟಿಂಗ್‌ನೊಂದಿಗೆ ನನಸಾಗಿಸುತ್ತಾರೆ.",
  "prompt.cta": "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
  "services.eyebrow": "ನಮ್ಮ ಕಲೆ",
  "services.title": "ಲೇಡೀಸ್ ಟೈಲರಿಂಗ್ ಸೇವೆಗಳು",
  "services.sub": "ಡಿಸೈನರ್ ಬ್ಲೌಸ್‌ನಿಂದ ವಧು ಉಡುಪಿನವರೆಗೆ — ಪ್ರತಿ ಹೊಲಿಗೆಯೂ ಪರಿಪೂರ್ಣ.",
  "services.viewAll": "ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ನೋಡಿ",
  "services.showLess": "ಕಡಿಮೆ ತೋರಿಸಿ",
  "promo.eyebrow": "ಚಂದ್ರ ಲೇಔಟ್‌ನಲ್ಲಿ ಕೈಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ",
  "promo.title": "ಡಿಸೈನರ್ ಬ್ಲೌಸ್ ಮತ್ತು ಚೂಡಿದಾರ್ ಹ್ಯಾಂಡ್ ವರ್ಕ್",
  "promo.sub": "ಸೂಕ್ಷ್ಮ ಹ್ಯಾಂಡ್ ವರ್ಕ್, ಮಶೀನ್ ಎಂಬ್ರಾಯ್ಡರಿ, ಆರಿ ಮತ್ತು ಮಗ್ಗಂ ಡಿಸೈನ್‌ಗಳಲ್ಲಿ ಪರಿಣಿತರು.",
  "why.eyebrow": "ಏಕೆ ಕಾವ್ಯ ಡ್ರೆಸ್ಸ್",
  "why.title": "ನಮ್ಮನ್ನೇ ಏಕೆ ಆರಿಸಬೇಕು",
  "why.sub": "ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ನೂರಾರು ಮಹಿಳೆಯರ ವಿಶ್ವಾಸ.",
  "why.fitting": "ಪರಿಪೂರ್ಣ ಫಿಟ್ಟಿಂಗ್",
  "why.fittingD": "ಪ್ರತಿ ಬಾರಿಯೂ ನಿಖರ ಅಳತೆ, ಸೊಗಸಾದ ಫಿಟ್.",
  "why.exp": "ಅನುಭವಿ ಟೈಲರ್‌ಗಳು",
  "why.expD": "ವರ್ಷಗಳ ಡಿಸೈನರ್ ಹೊಲಿಗೆ ಅನುಭವ.",
  "why.price": "ಕೈಗೆಟುಕುವ ಬೆಲೆ",
  "why.priceD": "ಪ್ರೀಮಿಯಂ ಗುಣಮಟ್ಟ, ಪ್ರಾಮಾಣಿಕ ಬೆಲೆ.",
  "why.design": "ಇತ್ತೀಚಿನ ಡಿಸೈನ್‌ಗಳು",
  "why.designD": "ಟ್ರೆಂಡಿಂಗ್ ನೆಕ್‌ಲೈನ್ ಮತ್ತು ಪ್ಯಾಟರ್ನ್‌ಗಳು.",
  "why.delivery": "ಸಮಯಕ್ಕೆ ವಿತರಣೆ",
  "why.deliveryD": "ಮದುವೆ, ಹಬ್ಬಗಳಿಗೆ ಸಮಯಕ್ಕೆ ಸಿದ್ಧ.",
  "why.finish": "ಗುಣಮಟ್ಟದ ಫಿನಿಶಿಂಗ್",
  "why.finishD": "ಪ್ರತಿ ಉಡುಪಿಗೂ ಅಚ್ಚುಕಟ್ಟಾದ ಫಿನಿಶಿಂಗ್.",
  "why.satisfaction": "ಗ್ರಾಹಕ ತೃಪ್ತಿ",
  "why.satisfactionD": "ನಿಮ್ಮ ಸಂತೋಷವೇ ನಮ್ಮ ಗುರಿ.",
  "search.eyebrow": "ಡಿಸೈನ್ ಫೈಂಡರ್",
  "search.title": "ಯಾವುದೇ ಬ್ಲೌಸ್ ಅಥವಾ ಡ್ರೆಸ್ ಡಿಸೈನ್ ಹುಡುಕಿ",
  "search.sub": "ಟ್ರೆಂಡಿಂಗ್ ಡಿಸೈನ್‌ಗಳನ್ನು ನೋಡಿ ಮತ್ತು ವಾಟ್ಸ್ಆ್ಯಪ್‌ಗೆ ಕಳುಹಿಸಿ.",
  "search.placeholder": "ಯಾವುದೇ ಬ್ಲೌಸ್ ಅಥವಾ ಡ್ರೆಸ್ ಡಿಸೈನ್ ಹುಡುಕಿ…",
  "search.empty": "ಯಾವುದೇ ಡಿಸೈನ್ ಸಿಗಲಿಲ್ಲ. 'boat neck', 'bridal' ಪ್ರಯತ್ನಿಸಿ.",
  "search.enquire": "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ",
  "gallery.eyebrow": "ಪೋರ್ಟ್‌ಫೋಲಿಯೊ",
  "gallery.title": "ನಮ್ಮ ಕೆಲಸದ ಗ್ಯಾಲರಿ",
  "gallery.sub": "ಕಸ್ಟಮ್ ಹೊಲಿಗೆ, ಡಿಸೈನರ್ ಬ್ಲೌಸ್ ಮತ್ತು ವಧು ಉಡುಪುಗಳ ನೋಟ.",
  "test.eyebrow": "ಸಂತೋಷದ ಗ್ರಾಹಕರು",
  "test.title": "ನಮ್ಮ ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯ",
  "test.sub": "ನಮ್ಮನ್ನು ನಂಬಿದ ಮಹಿಳೆಯರ ನಿಜವಾದ ಪ್ರೀತಿ.",
  "book.eyebrow": "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್",
  "book.title": "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ",
  "book.sub": "ಫಿಟ್ಟಿಂಗ್ ಸ್ಲಾಟ್ ಕಾಯ್ದಿರಿಸಿ — ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸುತ್ತೇವೆ.",
  "book.name": "ನಿಮ್ಮ ಹೆಸರು",
  "book.phone": "ಫೋನ್ ನಂಬರ್",
  "book.service": "ಸೇವೆ",
  "book.servicePick": "ಸೇವೆ ಆರಿಸಿ",
  "book.date": "ಇಷ್ಟದ ದಿನಾಂಕ",
  "book.message": "ಸಂದೇಶ",
  "book.msgPlaceholder": "ನಿಮ್ಮ ಡಿಸೈನ್ ಬಗ್ಗೆ ತಿಳಿಸಿ…",
  "book.submit": "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ",
  "contact.eyebrow": "ಸಂಪರ್ಕಿಸಿ",
  "contact.title": "ನಮ್ಮ ಬೊಟೀಕ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
  "contact.sub": "ಚಂದ್ರ ಲೇಔಟ್, ಕೆನರಾ ಬ್ಯಾಂಕ್ ಕಾಲೋನಿ, ಬೆಂಗಳೂರಿನ ಲೇಡೀಸ್ ಟೈಲರಿಂಗ್ ಶಾಪ್.",
  "contact.phone": "ಫೋನ್",
  "contact.whatsapp": "ವಾಟ್ಸ್ಆ್ಯಪ್",
  "contact.address": "ವಿಳಾಸ",
  "contact.hours": "ತೆರೆಯುವ ಸಮಯ",
  "contact.hoursVal": "ಸೋಮ – ಶನಿ: ಬೆಳಿಗ್ಗೆ 10:00 – ರಾತ್ರಿ 8:30 · ಭಾನು: ಬೆಳಿಗ್ಗೆ 10:00 – ಮಧ್ಯಾಹ್ನ 2:00",
  "contact.directions": "ದಾರಿ ಪಡೆಯಿರಿ",
  "footer.about": "ಬೆಂಗಳೂರಿನ ಪ್ರೀಮಿಯಂ ಲೇಡೀಸ್ ಟೈಲರಿಂಗ್ ಬೊಟೀಕ್ — ಡಿಸೈನರ್ ಬ್ಲೌಸ್, ವಧು ಉಡುಪು, ಕಸ್ಟಮ್ ಹೊಲಿಗೆ ಮತ್ತು ಆಲ್ಟರೇಶನ್.",
  "footer.quick": "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
  "footer.services": "ಸೇವೆಗಳು",
  "footer.reach": "ನಮ್ಮನ್ನು ತಲುಪಿ",
  "footer.rights": "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
  "footer.made": "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಪ್ರೀತಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ.",
};

const dictionaries: Record<Lang, Dict> = { en, kn };

type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  chosen: boolean;
  choose: (l: Lang) => void;
};

const Ctx = createContext<I18nCtx | null>(null);
const STORAGE_KEY = "kavya-lang";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    const saved = (typeof window !== "undefined" &&
      localStorage.getItem(STORAGE_KEY)) as Lang | null;
    if (saved === "en" || saved === "kn") {
      setLangState(saved);
      setChosen(true);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "kn" ? "kn" : "en";
      document.documentElement.classList.toggle("lang-kn", lang === "kn");
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, l);
  };
  const choose = (l: Lang) => {
    setLang(l);
    setChosen(true);
  };
  const t = (key: string) => dictionaries[lang][key] ?? en[key] ?? key;

  return (
    <Ctx.Provider value={{ lang, setLang, t, chosen, choose }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
