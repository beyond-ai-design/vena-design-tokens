export type VenaBrand = "vena" | "untitled" | "humain" | "mim";
export type VenaColorMode = "light" | "dark";
export declare const brands: readonly VenaBrand[];
export declare const colorModes: readonly VenaColorMode[];
export interface SetVenaThemeOptions {
  brand?: VenaBrand;
  mode?: VenaColorMode;
  target?: HTMLElement;
}
export declare function setVenaTheme(options?: SetVenaThemeOptions): void;
