function makeSandwich(...items: string[]) {
    console.log("Sandwich with: " + items.join(", "));
  }
  
  makeSandwich("Cheese", "Tomato");
  makeSandwich("Chicken", "Lettuce", "Mayo");
  makeSandwich("Beef", "Onion", "Sauce", "Cheese");
  