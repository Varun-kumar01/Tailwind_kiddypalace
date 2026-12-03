import { getProductPricing, hasValidSellingPrice } from './productPricing';

describe('product pricing', () => {
  it('uses a valid MRP when the selling price is negative', () => {
    expect(getProductPricing({ price: -10, mrp: 999 })).toEqual({
      price: 999,
      mrp: 999,
      hasDiscount: false,
      discountPercent: 0,
    });
  });

  it('keeps valid sale pricing and discounts unchanged', () => {
    expect(getProductPricing({ price: 10, mrp: 20 })).toEqual({
      price: 10,
      mrp: 20,
      hasDiscount: true,
      discountPercent: 50,
    });
  });

  it('reports no price when both values are invalid', () => {
    expect(getProductPricing({ price: -10, mrp: -20 }).price).toBeNull();
  });

  it('does not show a discount from a stored percent without a valid MRP', () => {
    expect(getProductPricing({ price: 80, mrp: null, discount_percent: 10 })).toEqual({
      price: 80,
      mrp: 80,
      hasDiscount: false,
      discountPercent: 0,
    });
  });

  it('rejects zero or negative selling prices for cart actions', () => {
    expect(hasValidSellingPrice({ price: 0 })).toBe(false);
    expect(hasValidSellingPrice({ price: -10 })).toBe(false);
    expect(hasValidSellingPrice({ price: 0.01 })).toBe(true);
  });
});
