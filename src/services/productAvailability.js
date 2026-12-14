const PRODUCT_AVAILABILITY_KEY = "rcw-product-availability";

export function getProductAvailability() {
  return JSON.parse(localStorage.getItem(PRODUCT_AVAILABILITY_KEY) || "{}");
}

export function isProductAvailable(
  product,
  availability = getProductAvailability(),
) {
  return availability[product.id] !== false;
}

export function saveProductAvailability(availability) {
  localStorage.setItem(PRODUCT_AVAILABILITY_KEY, JSON.stringify(availability));
}
