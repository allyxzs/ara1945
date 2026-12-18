import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, demoInput, chartData, DISHES } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo baiao de dois for 6", () => {
  const r = compute(demoInput());
  assert.equal(r.total_g, 1548);
  assert.equal(r.ingredients_g.rice, 420);
  assert.equal(r.ingredients_g.cowpea_beans, 330);
  assert.equal(r.pepper_g, 7.2);
  assert.equal(r.pot_l, 2.5);
  assert.equal(r.time_min, 55);
  assert.deepEqual(r.warnings, []);
});
test("acaraje flags palm oil and dried shrimp", () => {
  const r = compute({ dish: "acaraje", servings: 4, heat: 3 });
  assert.ok(r.warnings.includes("palm_oil"));
  assert.ok(r.warnings.includes("dried_shrimp"));
});
test("heat and big pot warnings", () => {
  const r = compute({ dish: "moqueca_baiana", servings: 20, heat: 5 });
  assert.ok(r.warnings.includes("very_hot"));
  assert.ok(r.warnings.includes("big_pot"));
  assert.equal(r.time_min, 60);
});
test("all dishes scale and validate", () => {
  for (const dish of Object.keys(DISHES))
    assert.ok(compute({ dish, servings: 2, heat: 0 }).total_g > 0, dish);
  assert.throws(() => compute({ dish: "pizza", servings: 2, heat: 0 }));
  assert.throws(() => compute({ dish: "vatapa", servings: 0, heat: 0 }));
  assert.throws(() => compute({ dish: "vatapa", servings: 2, heat: 9 }));
});
test("chart deterministic with labels", () => {
  const a = graficoSvg();
  assert.equal(a, graficoSvg());
  assert.ok(a.includes("rice"));
  assert.ok(chartData()[0].value >= chartData()[1].value);
});
