import { menuItems, MenuItem } from "./menuData";

export interface Ingredient {
  name: string;
  category: "Produce" | "Protein" | "Dairy" | "Pantry";
}

export interface DinnerDish {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: Ingredient[];
  isPandaExpress?: boolean;
  isHighProtein?: boolean;
  isLowCarb?: boolean;
  isUnder500Cal?: boolean;
}

export interface DayPlan {
  id: string; // "mon", "tue", etc.
  dayName: string; // "Monday"
  shortDay: string; // "Mon"
  dishName: string;
  note: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  selectedDishId?: string;
}

export interface StarterTemplate {
  id: string;
  name: string;
  badge: string;
  description: string;
  days: {
    shortDay: string;
    dishName: string;
    note: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  }[];
}

// Convert Panda Express items to DinnerDish format
const pandaDishes: DinnerDish[] = menuItems.map((item: MenuItem) => {
  const ingredients: Ingredient[] = [];
  const lowerName = item.name.toLowerCase();

  if (lowerName.includes("chicken")) {
    ingredients.push({ name: "Chicken Breast / Thighs", category: "Protein" });
  } else if (lowerName.includes("beef") || lowerName.includes("steak")) {
    ingredients.push({ name: "Beef Flank / Steak", category: "Protein" });
  } else if (lowerName.includes("shrimp") || lowerName.includes("seafood")) {
    ingredients.push({ name: "Shrimp / Seafood", category: "Protein" });
  } else if (lowerName.includes("tofu")) {
    ingredients.push({ name: "Tofu", category: "Protein" });
  } else {
    ingredients.push({ name: "Main Protein Choice", category: "Protein" });
  }

  if (lowerName.includes("rice")) {
    ingredients.push({ name: "Jasmine / White Rice", category: "Pantry" });
  } else if (lowerName.includes("chow mein") || lowerName.includes("noodle")) {
    ingredients.push({ name: "Noodles", category: "Pantry" });
  }

  if (lowerName.includes("greens") || lowerName.includes("broccoli") || lowerName.includes("veggie")) {
    ingredients.push({ name: "Broccoli & Mixed Vegetables", category: "Produce" });
  }

  ingredients.push({ name: "Soy Sauce & Asian Seasonings", category: "Pantry" });

  return {
    id: `panda-${item.id}`,
    name: `Panda Express ${item.name}`,
    category: item.category,
    calories: item.calories,
    protein: item.protein,
    carbs: item.carbohydrates,
    fat: item.totalFat,
    ingredients,
    isPandaExpress: true,
    isHighProtein: item.protein >= 20,
    isLowCarb: item.carbohydrates <= 20,
    isUnder500Cal: item.calories <= 500,
  };
});

// Curated popular home dinner options
export const homeDishes: DinnerDish[] = [
  {
    id: "home-grilled-salmon",
    name: "Grilled Salmon with Roasted Asparagus & Quinoa",
    category: "Seafood",
    calories: 520,
    protein: 42,
    carbs: 35,
    fat: 22,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: false,
    ingredients: [
      { name: "Salmon Fillets", category: "Protein" },
      { name: "Fresh Asparagus", category: "Produce" },
      { name: "Quinoa", category: "Pantry" },
      { name: "Olive Oil & Lemon", category: "Pantry" },
    ],
  },
  {
    id: "home-chicken-breast-veggies",
    name: "Herb Baked Chicken Breast & Sweet Potato Fries",
    category: "Poultry",
    calories: 460,
    protein: 45,
    carbs: 42,
    fat: 12,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Chicken Breast", category: "Protein" },
      { name: "Sweet Potatoes", category: "Produce" },
      { name: "Broccoli Florets", category: "Produce" },
      { name: "Olive Oil", category: "Pantry" },
    ],
  },
  {
    id: "home-turkey-meatballs",
    name: "Turkey Meatballs with Zucchini Noodles & Marinara",
    category: "Poultry",
    calories: 380,
    protein: 38,
    carbs: 18,
    fat: 16,
    isHighProtein: true,
    isLowCarb: true,
    isUnder500Cal: true,
    ingredients: [
      { name: "Ground Turkey", category: "Protein" },
      { name: "Zucchini (for zoodles)", category: "Produce" },
      { name: "Marinara Sauce", category: "Pantry" },
      { name: "Parmesan Cheese", category: "Dairy" },
    ],
  },
  {
    id: "home-beef-stir-fry",
    name: "Lean Beef & Broccoli Stir-Fry with Brown Rice",
    category: "Beef",
    calories: 490,
    protein: 36,
    carbs: 48,
    fat: 15,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Flank Steak / Beef Strips", category: "Protein" },
      { name: "Fresh Broccoli", category: "Produce" },
      { name: "Brown Rice", category: "Pantry" },
      { name: "Low Sodium Soy Sauce & Garlic", category: "Pantry" },
    ],
  },
  {
    id: "home-sheet-pan-fajitas",
    name: "Sheet Pan Chicken Fajita Bowl",
    category: "Poultry",
    calories: 440,
    protein: 40,
    carbs: 32,
    fat: 14,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Chicken Breast", category: "Protein" },
      { name: "Bell Peppers & Red Onion", category: "Produce" },
      { name: "Black Beans", category: "Pantry" },
      { name: "Salsa & Greek Yogurt", category: "Dairy" },
    ],
  },
  {
    id: "home-greek-turkey-bowl",
    name: "Greek Lean Ground Turkey Mediterranean Bowl",
    category: "Poultry",
    calories: 450,
    protein: 38,
    carbs: 28,
    fat: 18,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Ground Turkey", category: "Protein" },
      { name: "Cucumbers & Tomatoes", category: "Produce" },
      { name: "Feta Cheese", category: "Dairy" },
      { name: "Tzatziki Sauce", category: "Dairy" },
      { name: "Brown Rice or Cauliflower Rice", category: "Pantry" },
    ],
  },
  {
    id: "home-shrimp-tacos",
    name: "Cajun Shrimp Tacos with Slaw",
    category: "Seafood",
    calories: 410,
    protein: 32,
    carbs: 38,
    fat: 14,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Raw Shrimp", category: "Protein" },
      { name: "Corn Tortillas", category: "Pantry" },
      { name: "Shredded Cabbage Slaw", category: "Produce" },
      { name: "Limes & Cilantro", category: "Produce" },
      { name: "Avocado", category: "Produce" },
    ],
  },
  {
    id: "home-veggie-tofu-curry",
    name: "Coconut Curry Tofu with Mixed Vegetables",
    category: "Vegetarian",
    calories: 390,
    protein: 22,
    carbs: 34,
    fat: 19,
    isHighProtein: false,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Firm Tofu", category: "Protein" },
      { name: "Light Coconut Milk", category: "Pantry" },
      { name: "Bell Peppers & Spinach", category: "Produce" },
      { name: "Curry Paste & Garlic", category: "Pantry" },
    ],
  },
  {
    id: "home-slow-cooker-chili",
    name: "High-Protein Turkey & Bean Slow Cooker Chili",
    category: "Poultry",
    calories: 430,
    protein: 41,
    carbs: 36,
    fat: 11,
    isHighProtein: true,
    isLowCarb: false,
    isUnder500Cal: true,
    ingredients: [
      { name: "Lean Ground Turkey", category: "Protein" },
      { name: "Kidney Beans & Black Beans", category: "Pantry" },
      { name: "Diced Tomatoes", category: "Pantry" },
      { name: "Chili Spices & Onions", category: "Produce" },
    ],
  },
  {
    id: "home-lemon-herb-cod",
    name: "Baked Lemon Herb Cod with Roasted Cauliflower",
    category: "Seafood",
    calories: 320,
    protein: 36,
    carbs: 14,
    fat: 10,
    isHighProtein: true,
    isLowCarb: true,
    isUnder500Cal: true,
    ingredients: [
      { name: "Cod Fillets", category: "Protein" },
      { name: "Cauliflower Head", category: "Produce" },
      { name: "Lemons & Fresh Herbs", category: "Produce" },
      { name: "Olive Oil", category: "Pantry" },
    ],
  },
];

export const allDinnerDishes: DinnerDish[] = [...pandaDishes, ...homeDishes];

// Starter Templates
export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: "budget-week",
    name: "Budget-Friendly Week",
    badge: "Under $4/serving",
    description: "Nutritious, high-yield meals using affordable pantry staples and batch prep ingredients.",
    days: [
      { shortDay: "Mon", dishName: "Slow Cooker Turkey & Bean Chili", note: "Cook once, eat twice!", calories: 430, protein: 41, carbs: 36, fat: 11 },
      { shortDay: "Tue", dishName: "Sheet Pan Chicken Fajita Bowls", note: "Quick 25-min prep", calories: 440, protein: 40, carbs: 32, fat: 14 },
      { shortDay: "Wed", dishName: "Leftover Chili & Cornbread", note: "Budget hero night", calories: 480, protein: 42, carbs: 45, fat: 12 },
      { shortDay: "Thu", dishName: "Panda Express Teriyaki Chicken & Super Greens", note: "Healthy take-out night", calories: 470, protein: 50, carbs: 22, fat: 18 },
      { shortDay: "Fri", dishName: "Cajun Shrimp Tacos with Slaw", note: "Fun Friday dinner", calories: 410, protein: 32, carbs: 38, fat: 14 },
      { shortDay: "Sat", dishName: "Lean Beef & Broccoli Stir-Fry", note: "Uses frozen broccoli", calories: 490, protein: 36, carbs: 48, fat: 15 },
      { shortDay: "Sun", dishName: "Turkey Meatballs & Zucchini Pasta", note: "Light weekend comfort food", calories: 380, protein: 38, carbs: 18, fat: 16 },
    ],
  },
  {
    id: "high-protein-prep",
    name: "Meal Prep High-Protein",
    badge: "40g+ Protein/Day",
    description: "Designed for fitness tracking, muscle maintenance, and maximum satiety.",
    days: [
      { shortDay: "Mon", dishName: "Grilled Salmon & Roasted Asparagus", note: "Omega-3 power dinner", calories: 520, protein: 42, carbs: 35, fat: 22 },
      { shortDay: "Tue", dishName: "Herb Baked Chicken & Sweet Potato", note: "Clean macro balance", calories: 460, protein: 45, carbs: 42, fat: 12 },
      { shortDay: "Wed", dishName: "Greek Ground Turkey Bowl with Feta", note: "Prep batch ahead", calories: 450, protein: 38, carbs: 28, fat: 18 },
      { shortDay: "Thu", dishName: "Panda Express Black Pepper Steak & Super Greens", note: "High protein lower carb", calories: 340, protein: 28, carbs: 23, fat: 15 },
      { shortDay: "Fri", dishName: "Sheet Pan Chicken Fajita Bowls", note: "Post-workout meal", calories: 440, protein: 40, carbs: 32, fat: 14 },
      { shortDay: "Sat", dishName: "Lean Beef & Broccoli Stir-Fry", note: "Satisfying protein stir-fry", calories: 490, protein: 36, carbs: 48, fat: 15 },
      { shortDay: "Sun", dishName: "Baked Lemon Herb Cod & Cauliflower", note: "Light high protein close", calories: 320, protein: 36, carbs: 14, fat: 10 },
    ],
  },
  {
    id: "family-of-4",
    name: "Family of 4 Favorites",
    badge: "Kid Approved",
    description: "Crowd-pleasing dinners that are easy to double, customizable, and stress-free.",
    days: [
      { shortDay: "Mon", dishName: "Turkey Meatballs with Spaghetti & Marinara", note: "Classic family Monday", calories: 490, protein: 34, carbs: 54, fat: 14 },
      { shortDay: "Tue", dishName: "Cajun Shrimp & Chicken Tacos", note: "Taco Tuesday!", calories: 430, protein: 36, carbs: 40, fat: 14 },
      { shortDay: "Wed", dishName: "Panda Express Honey Sesame Chicken & Chow Mein", note: "Midweek family treat", calories: 690, protein: 25, carbs: 86, fat: 28 },
      { shortDay: "Thu", dishName: "Sheet Pan Chicken & Roasted Vegetables", note: "One pan easy clean-up", calories: 420, protein: 38, carbs: 30, fat: 14 },
      { shortDay: "Fri", dishName: "Homemade Flatbread Pizza & Salad", note: "Fun Friday movie night", calories: 510, protein: 26, carbs: 62, fat: 18 },
      { shortDay: "Sat", dishName: "Slow Cooker Turkey Chili Bowl", note: "Weekend warm & cozy", calories: 430, protein: 41, carbs: 36, fat: 11 },
      { shortDay: "Sun", dishName: "Grilled Chicken & Sweet Potato Fries", note: "Sunday family roast", calories: 460, protein: 45, carbs: 42, fat: 12 },
    ],
  },
  {
    id: "quick-30-min",
    name: "Quick 30-Min Weeknight Dinners",
    badge: "Under 30 Mins",
    description: "Fast, minimal-prep recipes perfect for busy workdays and packed schedules.",
    days: [
      { shortDay: "Mon", dishName: "Sheet Pan Chicken Fajita Bowls", note: "15 min prep, 15 min cook", calories: 440, protein: 40, carbs: 32, fat: 14 },
      { shortDay: "Tue", dishName: "Panda Express Mushroom Chicken & Super Greens", note: "Instant 10-min meal", calories: 350, protein: 27, carbs: 23, fat: 13 },
      { shortDay: "Wed", dishName: "Turkey Meatballs with Zucchini Noodles", note: "Quick skillet meal", calories: 380, protein: 38, carbs: 18, fat: 16 },
      { shortDay: "Thu", dishName: "Cajun Shrimp Tacos with Slaw", note: "Shrimp cooks in 5 mins", calories: 410, protein: 32, carbs: 38, fat: 14 },
      { shortDay: "Fri", dishName: "Coconut Curry Tofu & Veggies", note: "One-pot 20 min dinner", calories: 390, protein: 22, carbs: 34, fat: 19 },
      { shortDay: "Sat", dishName: "Baked Lemon Herb Cod & Veggies", note: "20 min bake time", calories: 320, protein: 36, carbs: 14, fat: 10 },
      { shortDay: "Sun", dishName: "Greek Ground Turkey Mediterranean Bowl", note: "Quick assembly bowl", calories: 450, protein: 38, carbs: 28, fat: 18 },
    ],
  },
];

// Sample weekly dinner calendar for the "Example Weekly Dinner Calendar" content section
export const SAMPLE_WEEKLY_CALENDAR = [
  { day: "Monday", dish: "Grilled Salmon with Roasted Asparagus & Quinoa", tags: ["High Protein", "Gluten Free"], calories: 520, protein: "42g", prepTime: "25 mins" },
  { day: "Tuesday", dish: "Panda Express Grilled Teriyaki Chicken & Super Greens", tags: ["Low Carb", "Fast Prep"], calories: 470, protein: "50g", prepTime: "10 mins" },
  { day: "Wednesday", dish: "Slow Cooker Turkey & Bean Chili", tags: ["Budget", "Batch Prep"], calories: 430, protein: "41g", prepTime: "15 mins prep" },
  { day: "Thursday", dish: "Turkey Meatballs with Zucchini Noodles & Marinara", tags: ["Keto Friendly", "Under 400 kcal"], calories: 380, protein: "38g", prepTime: "20 mins" },
  { day: "Friday", dish: "Cajun Shrimp Tacos with Fresh Lime Slaw", tags: ["Family Favorite", "Seafood"], calories: 410, protein: "32g", prepTime: "20 mins" },
  { day: "Saturday", dish: "Sheet Pan Chicken Fajita Bowls", tags: ["One Pan", "High Fiber"], calories: 440, protein: "40g", prepTime: "30 mins" },
  { day: "Sunday", dish: "Baked Lemon Herb Cod with Roasted Cauliflower", tags: ["Light Dinner", "Clean Eating"], calories: 320, protein: "36g", prepTime: "25 mins" },
];

export const HOW_TO_STEPS = [
  {
    step: "1",
    title: "Configure Your Calendar and Serving Size",
    text: "Choose Monday or Sunday as the first day of your week, then set the household serving size from 1 to 8 people. The planner uses your selected serving size to adjust ingredient quantities in the grocery list.",
  },
  {
    step: "2",
    title: "Add Meals or Use a Starter Template",
    text: "Enter a dish name in any day of the calendar and choose from available meals and recipes. You can also start with a pre-built template, such as Budget Week or High Protein, and customize it to fit your needs.",
  },
  {
    step: "3",
    title: "Review Nutrition and Rearrange Meals",
    text: "Your weekly calories, daily calorie average, and protein totals update as you add or change meals. You can also drag and drop meals between days to adjust your schedule.",
  },
  {
    step: "4",
    title: "Generate Your Grocery List and Export Your Plan",
    text: "When your plan is ready, review the automatically generated grocery list organized by categories such as Produce, Protein, Dairy, and Pantry. You can then print your plan or export it as a PDF, PNG, or text file.",
  },
];

export const DINNER_CALENDAR_FAQS = [
  {
    question: "How do I create a weekly dinner calendar?",
    answer:
      "Creating a weekly dinner calendar takes less than 2 minutes. Start by choosing your preferred start day (Monday or Sunday) and number of servings. Next, type your planned meal into each day's slot or select a recipe from our nutrition database to auto-calculate calories and macros. Finally, review your auto-generated grocery list and export your completed plan via Print, PDF, or PNG.",
  },
  {
    question: "How many dinners should I plan for the week?",
    answer:
      "Most nutritionists recommend planning 4 to 5 core dinner meals per week, leaving 1 to 2 nights for leftovers or flexible dining out. This prevents food waste, accommodates unexpected schedule changes, and keeps dinner prep stress-free.",
  },
  {
    question: "Can I print or save this dinner planner as a PDF?",
    answer:
      "Yes! Our interactive dinner planner features built-in 1-click Export options. Click 'Print' for a clean, ad-free hardcopy stylesheet, 'Export PDF' for a downloadable document, or 'Export PNG' to save a high-resolution snapshot ideal for mobile saving or Pinterest.",
  },
  {
    question: "Does this dinner planner calculate calories automatically?",
    answer:
      "Yes. When you type or select a dish from our nutrition database (which includes both Panda Express menu items and popular home-cooked dinner recipes), calories, protein, carbohydrates, and fat are automatically calculated and summed across the entire week.",
  },
  {
    question: "How does the auto-generated grocery list work?",
    answer:
      "As you fill in your weekly dinner grid, our algorithm automatically extracts ingredients for your planned meals, multiplies quantities based on your household servings setting, and organizes items into four clear supermarket categories: Produce, Protein, Dairy, and Pantry.",
  },
  {
    question: "Can I customize the start of the week from Sunday to Monday?",
    answer:
      "Yes. You can switch between Monday-start (Mon–Sun) and Sunday-start (Sun–Sat) grid views with one tap using the start day toggle at the top of the planner.",
  },
];
