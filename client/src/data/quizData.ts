import { QuizQuestion, RoutineStep, ProductRecommendation, SkinProfile } from "@shared/schema";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "skin-type",
    question: "How would you describe your skin type?",
    type: "single",
    category: "basic",
    options: [
      { value: "dry", label: "Dry - Often feels tight, flaky, or rough" },
      { value: "oily", label: "Oily - Shiny, large pores, prone to breakouts" },
      { value: "combination", label: "Combination - Oily T-zone, normal or dry cheeks" },
      { value: "sensitive", label: "Sensitive - Easily irritated, reactive to products" },
      { value: "normal", label: "Normal - Balanced, rarely problematic" }
    ]
  },
  {
    id: "main-concerns",
    question: "What are your main skin concerns? (Select all that apply)",
    type: "multiple",
    category: "concerns",
    options: [
      { value: "acne", label: "Acne and breakouts" },
      { value: "aging", label: "Fine lines and wrinkles" },
      { value: "dark-spots", label: "Dark spots and hyperpigmentation" },
      { value: "dullness", label: "Dull or uneven skin tone" },
      { value: "large-pores", label: "Large or visible pores" },
      { value: "redness", label: "Redness and irritation" },
      { value: "dehydration", label: "Dehydration and dryness" }
    ]
  },
  {
    id: "current-routine",
    question: "How extensive is your current skincare routine?",
    type: "single",
    category: "experience",
    options: [
      { value: "minimal", label: "Just cleanser and moisturizer" },
      { value: "basic", label: "3-5 products (cleanser, toner, moisturizer, sunscreen)" },
      { value: "moderate", label: "5-8 products including serums and treatments" },
      { value: "extensive", label: "8+ products, very familiar with K-beauty" }
    ]
  },
  {
    id: "time-commitment",
    question: "How much time can you dedicate to your skincare routine?",
    type: "single",
    category: "lifestyle",
    options: [
      { value: "quick", label: "5 minutes or less - I want something simple" },
      { value: "moderate", label: "5-10 minutes - I enjoy a relaxing routine" },
      { value: "thorough", label: "10-15 minutes - Skincare is my self-care time" },
      { value: "extensive", label: "15+ minutes - I love elaborate routines" }
    ]
  },
  {
    id: "budget",
    question: "What's your budget for skincare products?",
    type: "single",
    category: "budget",
    options: [
      { value: "budget", label: "Under $100 total - Looking for affordable options" },
      { value: "moderate", label: "$100-250 - Mid-range products are fine" },
      { value: "premium", label: "$250-500 - Quality is worth the investment" },
      { value: "luxury", label: "$500+ - I want the best products available" }
    ]
  },
  {
    id: "climate",
    question: "What's your climate like most of the year?",
    type: "single",
    category: "environment",
    options: [
      { value: "humid", label: "Humid and warm" },
      { value: "dry", label: "Dry and arid" },
      { value: "cold", label: "Cold and dry" },
      { value: "temperate", label: "Temperate with seasonal changes" }
    ]
  }
];

// Sample product database - todo: remove mock functionality
const productDatabase: ProductRecommendation[] = [
  {
    id: "banila-co-clean-it-zero",
    name: "Clean It Zero Cleansing Balm",
    brand: "Banila Co",
    description: "Gentle oil cleanser that melts away makeup and impurities",
    price: "$22",
    why: "Perfect for removing makeup and sunscreen without stripping your skin"
  },
  {
    id: "cosrx-low-ph-cleanser",
    name: "Low pH Good Morning Gel Cleanser",
    brand: "COSRX",
    description: "Gentle, low-pH cleanser that maintains skin barrier",
    price: "$12",
    why: "Mild enough for daily use while effectively cleansing"
  },
  {
    id: "paula-choice-bha",
    name: "Skin Perfecting 2% BHA Liquid Exfoliant",
    brand: "Paula's Choice",
    description: "Gentle chemical exfoliant with salicylic acid",
    price: "$32",
    why: "Helps unclog pores and improve skin texture"
  },
  {
    id: "some-by-mi-toner",
    name: "Red Tea Tree Spot Kill Toner",
    brand: "SOME BY MI",
    description: "Soothing toner with tea tree and centella",
    price: "$16",
    why: "Balances skin pH and provides gentle hydration"
  },
  {
    id: "missha-essence",
    name: "Time Revolution First Treatment Essence",
    brand: "MISSHA",
    description: "Hydrating essence that preps skin for other products",
    price: "$49",
    why: "Boosts hydration and enhances absorption of subsequent products"
  },
  {
    id: "ordinary-niacinamide",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    description: "High-strength niacinamide serum",
    price: "$7",
    why: "Reduces appearance of pores and controls oil production"
  },
  {
    id: "innisfree-eye-cream",
    name: "Green Tea Seed Eye Cream",
    brand: "Innisfree",
    description: "Lightweight eye cream with antioxidants",
    price: "$19",
    why: "Hydrates delicate eye area without heaviness"
  },
  {
    id: "mediheal-sheet-mask",
    name: "N.M.F Intensive Hydrating Mask",
    brand: "MEDIHEAL",
    description: "Deep hydration sheet mask",
    price: "$15",
    why: "Provides intensive moisture boost for dehydrated skin"
  },
  {
    id: "laneige-sleeping-mask",
    name: "Water Sleeping Mask",
    brand: "Laneige",
    description: "Overnight hydrating treatment",
    price: "$34",
    why: "Works overnight to restore and hydrate skin"
  },
  {
    id: "purito-sunscreen",
    name: "Centella Unscented Sun",
    brand: "PURITO",
    description: "Lightweight, non-greasy SPF 50+ sunscreen",
    price: "$17",
    why: "Essential daily protection that won't clog pores"
  }
];

export function generateRoutine(answers: Record<string, string[]>): {
  skinProfile: SkinProfile;
  steps: RoutineStep[];
} {
  // todo: remove mock functionality - replace with actual algorithm
  const skinType = answers["skin-type"]?.[0] as SkinProfile["skinType"] || "normal";
  const concerns = answers["main-concerns"] || [];
  const experience = answers["current-routine"]?.[0] || "basic";
  const timeCommitment = answers["time-commitment"]?.[0] || "moderate";

  const skinProfile: SkinProfile = {
    skinType,
    concerns,
    lifestyle: timeCommitment,
    experience
  };

  // Generate routine based on skin profile
  const baseSteps: RoutineStep[] = [
    {
      id: "oil-cleanser",
      name: "Oil Cleanser",
      description: "First step to remove makeup, sunscreen, and oil-based impurities",
      category: "evening",
      order: 1,
      products: [productDatabase[0]]
    },
    {
      id: "water-cleanser",
      name: "Water-Based Cleanser",
      description: "Second cleanse to remove remaining impurities and prep skin",
      category: skinType === "oily" ? "morning" : "evening",
      order: skinType === "oily" ? 1 : 2,
      products: [productDatabase[1]]
    },
    {
      id: "exfoliator",
      name: "Exfoliator",
      description: "Chemical exfoliant to remove dead skin cells and unclog pores",
      category: "weekly",
      order: 1,
      products: [productDatabase[2]]
    },
    {
      id: "toner",
      name: "Toner",
      description: "Balances skin pH and provides first layer of hydration",
      category: "morning",
      order: 2,
      products: [productDatabase[3]]
    },
    {
      id: "essence",
      name: "Essence",
      description: "Lightweight hydrating step that enhances absorption",
      category: "evening",
      order: 3,
      products: [productDatabase[4]]
    },
    {
      id: "serum",
      name: "Serum/Ampoule",
      description: "Targeted treatment for specific skin concerns",
      category: "morning",
      order: 3,
      products: [productDatabase[5]]
    },
    {
      id: "eye-care",
      name: "Eye Care",
      description: "Gentle treatment for the delicate eye area",
      category: "evening",
      order: 4,
      products: [productDatabase[6]]
    },
    {
      id: "sheet-mask",
      name: "Sheet Mask",
      description: "Intensive hydration and treatment boost",
      category: "weekly",
      order: 2,
      products: [productDatabase[7]]
    },
    {
      id: "moisturizer",
      name: "Moisturizer",
      description: "Seals in hydration and protects skin barrier",
      category: "evening",
      order: 5,
      products: [productDatabase[8]]
    },
    {
      id: "sunscreen",
      name: "Sunscreen",
      description: "Essential daily protection from UV damage",
      category: "morning",
      order: 4,
      products: [productDatabase[9]]
    }
  ];

  // Adjust routine based on skin type and concerns
  const adjustedSteps = baseSteps.map(step => {
    // Customize based on skin type
    if (skinType === "dry" && step.id === "water-cleanser") {
      return { ...step, category: "evening" as const };
    }
    if (skinType === "oily" && step.id === "moisturizer") {
      return { ...step, category: "morning" as const, order: 3 };
    }
    
    return step;
  });

  return { skinProfile, steps: adjustedSteps };
}