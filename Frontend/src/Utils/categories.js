// Display labels for the product categories stored in the database
export const CATEGORIES = [
  { label: "Makeup", value: "Makeup" },
  { label: "Skincare", value: "Skincare" },
  { label: "Hair", value: "Hair" },
  { label: "Bath & Body", value: "Bath And Body" },
  { label: "Tools & Brushes", value: "Tools&Brushes" },
  { label: "Gifts & Gift Cards", value: "Gift And Gift Card" },
];

// "Tools&Brushes" -> "Tools & Brushes"; unknown categories are shown as stored
export const categoryLabel = (value) =>
  CATEGORIES.find((c) => c.value === value)?.label || value;
