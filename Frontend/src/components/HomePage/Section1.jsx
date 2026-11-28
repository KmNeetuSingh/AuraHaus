import PromoCards from "./PromoCards";

const cards = [
  {
    img: "https://www.sephora.com/contentimages/2024-12-01-slotting-holiday-site-rwd-home-page-marketing-banner-ysl-us-handoff_01.jpg?imwidth=400",
    title: "Trending $50 & Under Gifts",
    description: "Discover the perfect makeup gifts under $50!",
    category: "Makeup",
    bgColor: "#7b136a",
  },
  {
    img: "https://www.sephora.com/contentimages/2024-11-29-slotting-just-arrived-v3-site-rwd-home-page-marketing-banner-english-SOL-US-CAN-handoff_01.jpg?imwidth=400",
    title: "Only at AuraHaus",
    description: "Shop exclusive hair care products now.",
    category: "Hair",
    bgColor: "#934c50",
  },
  {
    img: "https://www.sephora.com/contentimages/2024-12-1-sc-sku-site-desktop-mobile-app-home-page-rwd-marketing-banner-800x534-en-us.jpg?imwidth=400",
    title: "The Gift of Great Skin",
    description: "Give the gift of glowing skin this holiday season.",
    category: "Gift And Gift Card",
    bgColor: "#a20d2b",
  },
];

const Section1 = () => <PromoCards cards={cards} />;

export default Section1;
