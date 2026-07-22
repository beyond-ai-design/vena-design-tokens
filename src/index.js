export const brands = ["vena", "untitled", "humain", "mim"];
export const colorModes = ["light", "dark"];

export function setVenaTheme({ brand = "vena", mode = "light", target } = {}) {
  const element = target ?? document.documentElement;
  if (!brands.includes(brand)) throw new TypeError("Unknown VENA brand: " + brand);
  if (!colorModes.includes(mode)) throw new TypeError("Unknown VENA color mode: " + mode);
  element.dataset.venaBrand = brand;
  element.dataset.venaMode = mode;
}
