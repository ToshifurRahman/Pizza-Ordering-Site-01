const intl = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
});

export const priceConverter = (price) => intl.format(price);

export default function useCurrency(price) {
  return priceConverter(price);
}
