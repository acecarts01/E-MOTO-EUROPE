/**
 * Parcel shipping fee, shared by the cart and the order API so both charge the same.
 * Free from the threshold; otherwise the Germany rate, or the higher rate everywhere else.
 * `country` is the value of the checkout country select ('Deutschland', 'Frankreich', …).
 */
export function shippingFor(
  subtotal: number,
  country: string,
  rates: { freeShippingThreshold: number; shippingFee: number; shippingFeeEU: number },
) {
  if (subtotal === 0 || subtotal >= rates.freeShippingThreshold) return 0;
  return country === 'Deutschland' ? rates.shippingFee : rates.shippingFeeEU;
}
