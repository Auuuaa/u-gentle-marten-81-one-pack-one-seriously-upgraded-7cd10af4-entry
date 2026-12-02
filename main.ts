import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "SMOKY MISO-BUTTER RAMEN: one pack instant noodles, upgraded to a $14 bowl.",
  "BROTH: 1 tbsp miso, 1 tbsp butter, 1 tsp smoked paprika, 1 tsp sesame oil, 1/2 lime, juiced.",
  "PROTEIN: 100g chicken thigh. VEG: 60g mushrooms, 40g spinach, 2 spring onions. EGG: 1. TOPPINGS: 1 tbsp chilli crisp, 1 tsp sesame seeds.",
  "1. Boil egg 6.5 min, ice bath, halve. Cook noodles in 500ml boiling water 2 min, drain, save 120ml of it.",
  "2. Medium heat: melt butter, fry mushrooms 2 min, add 1 garlic clove, 30 sec.",
  "3. Add miso, paprika, sesame oil, noodle water; simmer 1 min. Add chicken, cook 3 min.",
  "4. Add noodles and sachet; toss 1 min. Wilt spinach 30 sec, off heat add lime.",
  "5. Bowl it: noodles, broth, egg, spring onion, chilli crisp, sesame.",
  "VARIATIONS: (1) Veggie: 100g fried tofu for chicken. (2) Spicy-sour: peanut butter for butter, 2x lime.",
  "TIPS: (1) Undercook 30 sec - noodles finish in hot broth, stay springy not soggy. (2) Noodle water makes broth cling. (3) Taste first: miso + sachet is salty enough.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
