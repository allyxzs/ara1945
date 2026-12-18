// ara1945 core: Northeast Brazil flavors notebook (pure, testable, zero deps).
export interface PlateInput { dish: string; servings: number; heat: number; }
interface Dish { region: string; time_min: number; per_serving_g: Record<string, number>; }

export const DISHES: Record<string, Dish> = {
  acaraje: { region: "Bahia coast", time_min: 70, per_serving_g: {
    black_eyed_peas: 90, onion: 25, palm_oil: 20, dried_shrimp: 15, vatapa_filling: 40, tomato: 15 } },
  baiao_de_dois: { region: "Ceará / sertão", time_min: 55, per_serving_g: {
    rice: 70, cowpea_beans: 55, queijo_coalho: 35, carne_de_sol: 45, butter: 10,
    coriander: 4, onion: 20, garlic: 3, tomato: 16 } },
  carne_de_sol: { region: "Sertão", time_min: 65, per_serving_g: {
    salted_beef: 160, cassava: 120, butter: 12, onion: 25, queijo_coalho: 30 } },
  vatapa: { region: "Bahia coast", time_min: 50, per_serving_g: {
    bread: 45, coconut_milk: 90, palm_oil: 18, dried_shrimp: 20, peanut: 25, cashew: 20, onion: 20 } },
  moqueca_baiana: { region: "Bahia coast", time_min: 45, per_serving_g: {
    white_fish: 180, coconut_milk: 80, palm_oil: 15, bell_pepper: 45, tomato: 55, onion: 35, coriander: 5 } },
  cuscuz_nordestino: { region: "Nordeste", time_min: 25, per_serving_g: {
    corn_flakes: 80, coconut_milk: 40, queijo_coalho: 35, butter: 8, egg: 25 } },
  escondidinho: { region: "Pernambuco / sertão", time_min: 60, per_serving_g: {
    cassava: 150, carne_de_sol: 90, queijo_coalho: 40, milk: 45, butter: 10, onion: 20 } },
};

const round1 = (x: number): number => Math.round(x * 10) / 10;

export function compute(input: PlateInput) {
  const dish = DISHES[input.dish];
  if (!dish) throw new Error("unknown dish: " + input.dish + " (try " + Object.keys(DISHES).join(", ") + ")");
  if (!Number.isFinite(input.servings) || input.servings < 1 || input.servings > 60)
    throw new Error("servings must be between 1 and 60");
  if (!Number.isFinite(input.heat) || input.heat < 0 || input.heat > 5)
    throw new Error("heat must be between 0 and 5");
  const ingredients_g: Record<string, number> = {};
  let total = 0;
  for (const [name, per] of Object.entries(dish.per_serving_g)) {
    const grams = Math.round(per * input.servings);
    ingredients_g[name] = grams;
    total += grams;
  }
  const warnings: string[] = [];
  if (ingredients_g.palm_oil) warnings.push("palm_oil");
  if (ingredients_g.dried_shrimp) warnings.push("dried_shrimp");
  if (input.heat >= 4) warnings.push("very_hot");
  if (input.servings > 12) warnings.push("big_pot");
  return {
    dish: input.dish,
    region: dish.region,
    servings: input.servings,
    ingredients_g,
    pepper_g: round1(input.servings * input.heat * 0.6),
    total_g: total,
    pot_l: round1((total / 1000) * 1.6),
    time_min: dish.time_min + (input.servings > 12 ? 15 : 0),
    warnings,
  };
}

export function demoInput(): PlateInput {
  return { dish: "baiao_de_dois", servings: 6, heat: 2 };
}

export function chartData(): { label: string; value: number }[] {
  const demo = compute(demoInput());
  return Object.entries(demo.ingredients_g)
    .map(([label, value]) => ({ label: label.replace(/_/g, " "), value }))
    .sort((a, b) => b.value - a.value);
}
