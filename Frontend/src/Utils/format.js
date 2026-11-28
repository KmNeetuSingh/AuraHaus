const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// 3.4560000000000004 -> "$3.46"
export const formatPrice = (value) => currency.format(Number(value) || 0);

export const categoryLink = (category) =>
  `/products?category=${encodeURIComponent(category)}`;
