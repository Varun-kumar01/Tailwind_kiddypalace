const toPositivePrice = (value) => {
  if (value === null || value === undefined || value === '') return null;

  const price = Number(value);
  return Number.isFinite(price) && price > 0 ? price : null;
};

export const getProductPricing = (product) => {
  const sellingPrice = toPositivePrice(product?.price);
  const mrp = toPositivePrice(product?.mrp);
  const price = sellingPrice ?? mrp;
  const hasDiscount = sellingPrice !== null && mrp !== null && mrp > sellingPrice;

  return {
    price,
    mrp: mrp ?? price,
    hasDiscount,
    discountPercent: hasDiscount ? Math.round(((mrp - sellingPrice) / mrp) * 100) : 0,
  };
};

export const hasValidSellingPrice = (product) => toPositivePrice(product?.price) !== null;
