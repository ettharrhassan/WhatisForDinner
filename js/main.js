var img = document.getElementById("img");
var ratingAverage = document.getElementById("ratingAverage");
var ratingReviews = document.getElementById("ratingReviews");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");
var level = document.getElementById("level");
var country = document.getElementById("country");
var mealName = document.getElementById("mealName");
var mealDescription = document.getElementById("mealDescription");
var calories = document.getElementById("calories");
var protein = document.getElementById("protein");
var carbohydrates = document.getElementById("carbohydrates");
var fat = document.getElementById("fat");
var fiber = document.getElementById("fiber");
var sodium = document.getElementById("sodium");
var chefsTips = document.getElementById("chefsTips");
var instructions = document.getElementById("instructions");
var ingredients = document.getElementById("ingredientsList");

var meals = [
  {
    name: "Mediterranean Quinoa Bowl",
    img: "images/recipe 1.jpg",
    level: "Easy",
    country: "Mediterranean",
    ratingAverage: "4.5",
    ratingReviews: "(156 reviews)",
    prepTime: 20,
    cookTime: 35,
    servings: "2 people",
    mealDescription:
      "Healthy bowl with quinoa, vegetables, and tahini dressing",
    calories: "480 kcal",
    protein: "18g",
    carbohydrates: "58g",
    fat: "20g",
    fiber: "10g",
    sodium: "540mg",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
    ],

    chefsTips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    name: "Garlic Butter Shrimp",
    img: "images/recipe 2.jpg",
    level: "Easy",
    country: "Mediterranean",
    ratingAverage: "4.7",
    ratingReviews: "(203 reviews)",
    prepTime: 10,
    cookTime: 15,
    servings: "3 people",
    mealDescription: "Juicy shrimp seared in garlic butter with fresh herbs",
    calories: "320 kcal",
    protein: "28g",
    carbohydrates: "4g",
    fat: "21g",
    fiber: "1g",
    sodium: "480mg",
    ingredients: [
      "1 lb large shrimp, shell-on",
      "4 cloves garlic, minced",
      "3 tbsp butter",
      "2 tbsp olive oil",
      "Fresh parsley, chopped",
      "1 lemon, juiced",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Pat shrimp dry and season with salt and pepper.",
      "Heat olive oil and butter in a pan over medium-high heat.",
      "Add garlic and sauté until fragrant, about 30 seconds.",
      "Add shrimp and cook 2-3 minutes per side until pink and curled.",
      "Finish with lemon juice and fresh parsley, serve immediately.",
    ],
    chefsTips: [
      "Don't overcrowd the pan or the shrimp will steam instead of sear",
      "Leave the shells on for extra flavor while cooking",
      "Have all ingredients prepped before starting - this cooks fast",
      "Serve with crusty bread to soak up the garlic butter",
    ],
  },
  {
    name: "Spaghetti alla Carbonara",
    img: "images/recipe 3.jpg",
    level: "Medium",
    country: "Italian",
    ratingAverage: "4.8",
    ratingReviews: "(312 reviews)",
    prepTime: 10,
    cookTime: 20,
    servings: "2 people",
    mealDescription:
      "Classic Roman pasta with pancetta, egg, and pecorino cheese",
    calories: "620 kcal",
    protein: "26g",
    carbohydrates: "68g",
    fat: "26g",
    fiber: "3g",
    sodium: "710mg",
    ingredients: [
      "200g spaghetti",
      "100g pancetta, diced",
      "2 large eggs",
      "1 egg yolk",
      "50g pecorino cheese, grated",
      "Black pepper, freshly cracked",
      "Salt to taste",
    ],
    instructions: [
      "Bring a large pot of salted water to boil and cook spaghetti until al dente.",
      "While pasta cooks, fry pancetta in a pan until crispy.",
      "Whisk eggs, egg yolk, and pecorino together in a bowl.",
      "Drain pasta, reserving some pasta water, and add to the pancetta pan off heat.",
      "Quickly stir in the egg mixture, adding pasta water until creamy. Top with more cheese and pepper.",
    ],
    chefsTips: [
      "Remove the pan from heat before adding eggs to avoid scrambling",
      "Use starchy pasta water to loosen the sauce to the right consistency",
      "Freshly grated pecorino melts better than pre-shredded cheese",
      "Serve immediately - carbonara doesn't reheat well",
    ],
  },
  {
    name: "Classic Caesar Salad",
    img: "images/recipe 4.jpg",
    level: "Easy",
    country: "American",
    ratingAverage: "4.4",
    ratingReviews: "(178 reviews)",
    prepTime: 15,
    cookTime: 0,
    servings: "2 people",
    mealDescription:
      "Crisp romaine lettuce with croutons, parmesan, and Caesar dressing",
    calories: "290 kcal",
    protein: "9g",
    carbohydrates: "18g",
    fat: "20g",
    fiber: "4g",
    sodium: "560mg",
    ingredients: [
      "1 head romaine lettuce, chopped",
      "Cherry tomatoes, halved",
      "1 cup croutons",
      "1/2 cup parmesan, shaved",
      "Caesar dressing",
      "Fresh parsley, chopped",
      "Black pepper to taste",
    ],
    instructions: [
      "Wash and chop the romaine lettuce, then place in a large bowl.",
      "Add cherry tomatoes and croutons on top.",
      "Drizzle with Caesar dressing and toss gently to coat.",
      "Top with shaved parmesan and fresh parsley.",
      "Season with black pepper and serve immediately.",
    ],
    chefsTips: [
      "Chill the lettuce before assembling for extra crunch",
      "Make croutons fresh from stale bread for the best texture",
      "Toss the salad just before serving to keep croutons crisp",
      "Add grilled chicken for a heartier meal",
    ],
  },
  {
    name: "Thai Red Curry",
    img: "images/recipe 5.jpg",
    level: "Medium",
    country: "Thai",
    ratingAverage: "4.6",
    ratingReviews: "(241 reviews)",
    prepTime: 15,
    cookTime: 25,
    servings: "4 people",
    mealDescription:
      "Spicy and aromatic curry with eggplant, bell peppers, and Thai basil",
    calories: "410 kcal",
    protein: "14g",
    carbohydrates: "22g",
    fat: "30g",
    fiber: "6g",
    sodium: "690mg",
    ingredients: [
      "3 tbsp red curry paste",
      "2 cans coconut milk",
      "1 eggplant, sliced",
      "1 red bell pepper, sliced",
      "2 dried red chilies",
      "Fresh Thai basil leaves",
      "2 tbsp fish sauce",
      "1 tbsp brown sugar",
    ],
    instructions: [
      "Heat a spoonful of coconut milk in a pot and fry the curry paste until fragrant.",
      "Add the rest of the coconut milk and bring to a gentle simmer.",
      "Add eggplant and bell pepper, cooking until tender.",
      "Season with fish sauce and brown sugar to balance the flavors.",
      "Remove from heat and stir in fresh Thai basil before serving with rice.",
    ],
    chefsTips: [
      "Use the thick coconut cream on top of the can to fry the paste first",
      "Adjust chilies based on your spice tolerance",
      "Add basil at the very end so it stays fragrant",
      "Serve with jasmine rice to soak up the sauce",
    ],
  },
  {
    name: "Grilled Halloumi Sandwich",
    img: "images/recipe 6.jpg",
    level: "Easy",
    country: "Mediterranean",
    ratingAverage: "4.5",
    ratingReviews: "(132 reviews)",
    prepTime: 10,
    cookTime: 10,
    servings: "2 people",
    mealDescription:
      "Crusty baguette loaded with grilled halloumi, greens, and tomatoes",
    calories: "450 kcal",
    protein: "20g",
    carbohydrates: "42g",
    fat: "22g",
    fiber: "3g",
    sodium: "820mg",
    ingredients: [
      "1 baguette, halved lengthwise",
      "200g halloumi cheese, sliced",
      "Mixed lettuce leaves",
      "Cherry tomatoes, halved",
      "Red onion, thinly sliced",
      "Honey mustard sauce",
      "Olive oil for grilling",
    ],
    instructions: [
      "Heat olive oil in a pan and grill halloumi slices until golden on both sides.",
      "Lightly toast the baguette halves in the same pan.",
      "Spread honey mustard sauce on the bread.",
      "Layer lettuce, tomatoes, red onion, and grilled halloumi.",
      "Close the sandwich, press gently, and slice to serve.",
    ],
    chefsTips: [
      "Halloumi doesn't melt, so slice it thin for the best bite",
      "Grill halloumi until golden brown for a crispy crust",
      "Toast the bread for extra crunch and to prevent sogginess",
      "Add a drizzle of chili oil for a spicy kick",
    ],
  },
  {
    name: "Spicy Chickpea Tacos",
    img: "images/recipe 7.jpg",
    level: "Easy",
    country: "Mexican",
    ratingAverage: "4.6",
    ratingReviews: "(189 reviews)",
    prepTime: 15,
    cookTime: 20,
    servings: "3 people",
    mealDescription:
      "Crispy spiced chickpeas and roasted sweet potato in soft tortillas",
    calories: "380 kcal",
    protein: "13g",
    carbohydrates: "52g",
    fat: "14g",
    fiber: "11g",
    sodium: "450mg",
    ingredients: [
      "1 can chickpeas, drained",
      "1 sweet potato, diced",
      "6 small tortillas",
      "1 avocado, sliced",
      "Red onion, diced",
      "Fresh cilantro",
      "1 lime, cut into wedges",
      "Chili powder, cumin, paprika",
    ],
    instructions: [
      "Toss chickpeas and sweet potato with spices and roast at 200°C for 20 minutes.",
      "Warm the tortillas in a dry pan until soft and lightly charred.",
      "Fill each tortilla with roasted chickpeas and sweet potato.",
      "Top with avocado slices, red onion, and cilantro.",
      "Squeeze fresh lime juice over the tacos before serving.",
    ],
    chefsTips: [
      "Roast chickpeas until crispy for the best texture contrast",
      "Char the tortillas directly over a flame for extra flavor",
      "Add pickled onions for a tangy crunch",
      "Serve with a side of hot sauce or salsa",
    ],
  },
  {
    name: "Butter Chicken with Naan",
    img: "images/recipe 8.jpg",
    level: "Medium",
    country: "Indian",
    ratingAverage: "4.9",
    ratingReviews: "(276 reviews)",
    prepTime: 20,
    cookTime: 40,
    servings: "4 people",
    mealDescription:
      "Creamy tomato-based chicken curry served with fresh garlic naan",
    calories: "540 kcal",
    protein: "34g",
    carbohydrates: "36g",
    fat: "28g",
    fiber: "4g",
    sodium: "780mg",
    ingredients: [
      "600g chicken thighs, cubed",
      "2 cups tomato puree",
      "1/2 cup heavy cream",
      "2 tbsp butter",
      "1 tbsp ginger-garlic paste",
      "Garam masala, turmeric, chili powder",
      "Fresh coriander, chopped",
      "4 pieces naan bread",
    ],
    instructions: [
      "Marinate chicken with yogurt and spices for at least 30 minutes.",
      "Sear the marinated chicken in butter until browned, then set aside.",
      "In the same pan, cook ginger-garlic paste and tomato puree until thickened.",
      "Return chicken to the pan and simmer with cream until cooked through.",
      "Garnish with fresh coriander and serve hot with garlic naan.",
    ],
    chefsTips: [
      "Marinate the chicken overnight for deeper flavor",
      "Simmer the sauce low and slow for a richer taste",
      "Balance acidity with a touch of sugar if the tomatoes are too tart",
      "Warm the naan directly over a flame for a smoky finish",
    ],
  },
  {
    name: "Double Smash Burger",
    img: "images/recipe 9.jpg",
    level: "Medium",
    country: "American",
    ratingAverage: "4.8",
    ratingReviews: "(298 reviews)",
    prepTime: 15,
    cookTime: 15,
    servings: "2 people",
    mealDescription:
      "Juicy double smashed beef patties with melted cheese and special sauce",
    calories: "710 kcal",
    protein: "38g",
    carbohydrates: "38g",
    fat: "44g",
    fiber: "2g",
    sodium: "980mg",
    ingredients: [
      "400g ground beef",
      "2 brioche buns",
      "4 slices cheddar cheese",
      "Lettuce, tomato, pickles, onion",
      "Special burger sauce",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Divide beef into 4 balls and season generously with salt and pepper.",
      "Smash each ball flat on a hot griddle and sear for 2 minutes.",
      "Flip, add cheese, and cook another 1-2 minutes until melted.",
      "Toast the brioche buns until golden.",
      "Stack two patties with sauce, lettuce, tomato, pickles, and onion.",
    ],
    chefsTips: [
      "Use a very hot pan for a proper crispy crust on the patties",
      "Don't press the patties after the initial smash - it dries them out",
      "Toast the buns in the beef fat for extra flavor",
      "Let the cheese fully melt before assembling",
    ],
  },
  {
    name: "Neapolitan Margherita Pizza",
    img: "images/recipe 10.jpg",
    level: "Medium",
    country: "Italian",
    ratingAverage: "4.9",
    ratingReviews: "(345 reviews)",
    prepTime: 90,
    cookTime: 10,
    servings: "2 people",
    mealDescription:
      "Wood-fired style pizza with San Marzano tomatoes, mozzarella, and basil",
    calories: "580 kcal",
    protein: "24g",
    carbohydrates: "70g",
    fat: "22g",
    fiber: "4g",
    sodium: "890mg",
    ingredients: [
      "250g pizza dough",
      "100g San Marzano tomatoes, crushed",
      "150g fresh mozzarella, torn",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "Salt to taste",
    ],
    instructions: [
      "Preheat oven to the highest setting with a pizza stone inside.",
      "Stretch the dough into a round base by hand.",
      "Spread crushed tomatoes evenly, leaving a border for the crust.",
      "Top with torn mozzarella and a drizzle of olive oil.",
      "Bake until the crust is charred and cheese is bubbling, then finish with fresh basil.",
    ],
    chefsTips: [
      "Let the dough rest at room temperature before stretching",
      "Don't overload with toppings or the crust will turn soggy",
      "A pizza stone or steel gives the best crispy base",
      "Add basil after baking so it stays vibrant and fresh",
    ],
  },
  {
    name: "Vegetable Lo Mein",
    img: "images/recipe 11.jpg",
    level: "Easy",
    country: "Chinese",
    ratingAverage: "4.5",
    ratingReviews: "(167 reviews)",
    prepTime: 15,
    cookTime: 15,
    servings: "3 people",
    mealDescription:
      "Stir-fried noodles with crisp vegetables in a savory soy garlic sauce",
    calories: "410 kcal",
    protein: "12g",
    carbohydrates: "62g",
    fat: "12g",
    fiber: "5g",
    sodium: "870mg",
    ingredients: [
      "300g lo mein noodles",
      "1 carrot, julienned",
      "1 bell pepper, sliced",
      "1 cup cabbage, shredded",
      "3 tbsp soy sauce",
      "2 cloves garlic, minced",
      "1 tbsp sesame oil",
      "Spring onions, chopped",
    ],
    instructions: [
      "Cook the noodles according to package directions, then drain and set aside.",
      "Heat sesame oil in a wok and stir-fry garlic until fragrant.",
      "Add carrot, bell pepper, and cabbage, stir-frying until crisp-tender.",
      "Add the noodles and soy sauce, tossing everything together.",
      "Garnish with spring onions and serve hot.",
    ],
    chefsTips: [
      "Cook noodles just shy of al dente since they'll cook more in the wok",
      "Use high heat and keep everything moving for a proper stir-fry",
      "Prep all vegetables before starting - this cooks quickly",
      "Add a splash of oyster sauce for extra depth of flavor",
    ],
  },
  {
    name: "Crispy Vegetable Samosas",
    img: "images/recipe 12.jpg",
    level: "Medium",
    country: "Indian",
    ratingAverage: "4.7",
    ratingReviews: "(214 reviews)",
    prepTime: 30,
    cookTime: 20,
    servings: "4 people",
    mealDescription:
      "Golden fried pastries filled with spiced potatoes and peas",
    calories: "260 kcal",
    protein: "5g",
    carbohydrates: "34g",
    fat: "12g",
    fiber: "3g",
    sodium: "410mg",
    ingredients: [
      "12 samosa pastry sheets",
      "2 potatoes, boiled and mashed",
      "1/2 cup green peas",
      "1 tsp cumin seeds",
      "Garam masala, turmeric, chili powder",
      "Fresh coriander, chopped",
      "Oil for frying",
    ],
    instructions: [
      "Sauté cumin seeds, then add mashed potatoes, peas, and spices to make the filling.",
      "Let the filling cool slightly, then place a spoonful onto each pastry sheet.",
      "Fold into a triangle shape and seal the edges with water.",
      "Heat oil and fry the samosas until golden and crispy.",
      "Drain on paper towels and serve with mint and tamarind chutney.",
    ],
    chefsTips: [
      "Make sure the filling is fully cooled before wrapping to keep the pastry crisp",
      "Seal the edges tightly so the filling doesn't leak while frying",
      "Fry on medium heat to cook through without burning the outside",
      "Serve with both sweet and spicy chutneys for balance",
    ],
  },
  {
    name: "Chicken Fried Rice",
    img: "images/recipe 13.jpg",
    level: "Easy",
    country: "Asian",
    ratingAverage: "4.6",
    ratingReviews: "(198 reviews)",
    prepTime: 10,
    cookTime: 15,
    servings: "3 people",
    mealDescription:
      "Savory fried rice with tender chicken, peas, corn, and carrots",
    calories: "460 kcal",
    protein: "22g",
    carbohydrates: "58g",
    fat: "14g",
    fiber: "3g",
    sodium: "760mg",
    ingredients: [
      "3 cups cooked rice, cold",
      "200g chicken breast, diced",
      "1/2 cup peas and carrots",
      "1/4 cup corn kernels",
      "3 tbsp soy sauce",
      "2 eggs, beaten",
      "2 cloves garlic, minced",
      "Spring onions, chopped",
    ],
    instructions: [
      "Cook diced chicken in a hot pan or wok until golden and cooked through.",
      "Push chicken aside, scramble the eggs in the same pan.",
      "Add garlic, peas, carrots, and corn, stir-frying briefly.",
      "Add the cold rice and soy sauce, breaking up clumps and mixing well.",
      "Stir-fry until everything is heated through, then top with spring onions.",
    ],
    chefsTips: [
      "Use day-old cold rice for the best fried rice texture",
      "Cook on high heat to avoid mushy, steamed rice",
      "Scramble eggs separately first for evenly distributed pieces",
      "Add a dash of sesame oil at the end for extra aroma",
    ],
  },
];

function MealDisplay() {
  var random = Math.floor(Math.random() * meals.length);

  mealName.innerHTML = `${meals[random].name}`;
  ratingAverage.innerHTML = `${meals[random].ratingAverage}`;
  ratingReviews.innerHTML = `${meals[random].ratingReviews}`;
  prepTime.innerHTML = `${meals[random].prepTime}`;
  cookTime.innerHTML = `${meals[random].cookTime}`;
  servings.innerHTML = `${meals[random].servings}`;
  level.innerHTML = `${meals[random].level}`;
  country.innerHTML = `${meals[random].country}`;
  mealDescription.innerHTML = `${meals[random].mealDescription}`;
  calories.innerHTML = `${meals[random].calories}`;
  protein.innerHTML = `${meals[random].protein}`;
  carbohydrates.innerHTML = `${meals[random].carbohydrates}`;
  fat.innerHTML = `${meals[random].fat}`;
  fiber.innerHTML = `${meals[random].fiber}`;
  sodium.innerHTML = `${meals[random].sodium}`;
  img.setAttribute("src", `${meals[random].img}`);

  var container1 = "";
  var container2 = "";
  var container3 = "";

  for (var i = 0; i < meals[random].ingredients.length; i++) {
    container1 += ` <li>
    <span class="num-icon">${i + 1}</span>
    <p>${meals[random].ingredients[i]}</p>
    </li>`;
  }

  ingredients.innerHTML = container1;

  for (var i = 0; i < meals[random].instructions.length; i++) {
    container2 += ` <li><span class="num-icon">
  ${i + 1}</span>
  <p>${meals[random].instructions[i]}</p>
   </li>`;
  }

  instructions.innerHTML = container2;

  for (var i = 0; i < meals[random].chefsTips.length; i++) {
    container3 += `   <div
        class="tip-box">
        <span class="tip-icon"><i class="fa-solid fa-check"></i>
        </span>
        <p>${meals[random].chefsTips[i]}</p>
        </div>`;
  }

  chefsTips.innerHTML = container3;

  if (meals[random].prepTime + meals[random].cookTime >= 45) {
    document
      .getElementById("timeWarning")
      .classList.replace("d-none", "d-flex");
  } else if (meals[random].prepTime + meals[random].cookTime < 45) {
    document
      .getElementById("timeWarning")
      .classList.replace("d-flex", "d-none");
  }
}
MealDisplay();
