import PromoCards from "./PromoCards";

const cards = [
  {
    img: "https://www.sephora.com/contentimages/FY243785-2024-site-home-page-RWD-marketing-banner-ease-convenience-us-2937-release-artwork.jpg?imwidth=400",
    title: "Get Your Gifts On Your Time",
    description: "Fast, easy options for stress-free holiday shopping, with plenty of variety.",
    bgColor: "#0e5e5f",
    category: "Gift And Gift Card",
  },
  {
    img: "https://www.sephora.com/contentimages/FY243785-2024-holiday-site-home-page-RWD-marketing-banner-hub-2936-release.jpg?imwidth=400",
    title: "Your Holiday Gifts Here",
    description: "Find the season's hottest presents and offers, or explore options that suit your style.",
    bgColor: "#c2564f",
    // Was "Learn More", which isn't a category, so the link always showed zero products
    category: "Bath And Body",
  },
  {
    img: "https://www.sephora.com/contentimages/FY243785-2024-site-home-page-RWD-marketing-banner-community-us-ca-2947-release-image-only.jpg?imwidth=400",
    title: "Get Holiday Shopping Here",
    description: "Our community is the best place to share gift ideas, holiday hauls, and more.",
    bgColor: "#10416c",
    category: "Makeup",
  },
];

const Section4 = () => <PromoCards cards={cards} />;

export default Section4;
