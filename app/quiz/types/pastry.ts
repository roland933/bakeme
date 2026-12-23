export type PastryType =
  | "croissant"
  | "kakaos_csiga"
  | "pogacsa"
  | "turos_taska"
  | "almas_retes"
  | "makos_retes"
  | "sajtos_stangli"
  | "lekvaros_bukta";

export interface Pastry {
  id: PastryType;
  name: string;
  personality: string;
  description: string;
  traits: string[];
  image: string;
}