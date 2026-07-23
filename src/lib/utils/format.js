export function formatFishPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price));
}

export function formatFishPricePerKg(price) {
  return `${formatFishPrice(price)}/kg`;
}
