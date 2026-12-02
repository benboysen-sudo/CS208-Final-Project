// menu.js - menu items for the Menu page.
// Content comes from the client's menu PDF. Keeping it here (instead of
// hard-coding it in the template) means the Pug page can loop over it, and
// prices only need to be changed in one place.

module.exports = {
  donuts: [
    { name: 'Classic Glazed', price: '$2.50', description: 'Our legendary original – light, fluffy, and perfectly glazed' },
    { name: 'Maple Bacon Bar', price: '$3.75', description: 'Rich maple glaze topped with crispy applewood bacon' },
    { name: 'Boston Cream', price: '$3.50', description: 'Bavarian cream filling, dark chocolate ganache topping' },
    { name: 'Blueberry Cake', price: '$3.25', description: 'Dense cake donut bursting with fresh blueberries' },
    { name: 'Cinnamon Sugar Twist', price: '$2.75', description: 'Hand-twisted and tossed in cinnamon sugar' },
    { name: 'Strawberry Frosted', price: '$3.00', description: 'Vanilla donut with strawberry glaze and rainbow sprinkles' },
    { name: 'Chocolate Old Fashioned', price: '$3.25', description: 'Sour cream donut with rich chocolate glaze' },
    { name: 'Lemon Poppy Seed', price: '$3.50', description: 'Bright lemon glaze with poppy seed crunch' },
    { name: 'Dulce de Leche', price: '$3.75', description: 'Caramel cream filled, drizzled with dulce de leche' },
    { name: 'PB & J', price: '$3.75', description: 'Peanut butter glaze with raspberry jam filling' }
  ],

  donutHoles: {
    flavors: 'Glazed, Chocolate, or Cinnamon Sugar',
    note: 'Mix and match flavors!',
    prices: [
      { size: 'Half Dozen', price: '$4.50' },
      { size: 'Dozen', price: '$7.99' }
    ]
  },

  coffee: [
    { name: 'Drip Coffee', sm: '$2.25', md: '$2.75', lg: '$3.25', description: 'House blend or single origin' },
    { name: 'Cold Brew', sm: '$3.50', md: '$4.00', lg: '$4.50', description: 'Slow-steeped 18 hours, smooth and bold' },
    { name: 'Espresso', sm: '$3.00', md: null, lg: null, description: 'Double shot pulled to order' },
    { name: 'Americano', sm: '$3.25', md: '$3.75', lg: '$4.25', description: 'Espresso and hot water, classic and clean' },
    { name: 'Latte', sm: '$4.25', md: '$4.75', lg: '$5.25', description: 'Espresso with steamed milk, choice of milk' },
    { name: 'Cappuccino', sm: '$4.25', md: '$4.75', lg: '$5.25', description: 'Equal parts espresso, steamed milk, foam' },
    { name: 'Mocha', sm: '$4.75', md: '$5.25', lg: '$5.75', description: 'Espresso, chocolate, steamed milk, whipped cream' },
    { name: 'Vanilla Chai Latte', sm: '$4.50', md: '$5.00', lg: '$5.50', description: 'Spiced chai with vanilla and steamed milk' }
  ],

  addOns: [
    { name: 'Extra shot', price: '+$0.75' },
    { name: 'Flavored syrup', price: '+$0.50' },
    { name: 'Oat / Almond / Soy milk', price: '+$0.60' },
    { name: 'Whipped cream', price: '+$0.50' },
    { name: 'Cold foam', price: '+$0.75' }
  ],

  otherDrinks: [
    { name: 'Fresh Squeezed OJ', price: '$3.50' },
    { name: 'Hot Chocolate', price: '$3.75' },
    { name: 'Iced Tea (Sweet / Unsweet)', price: '$2.50' },
    { name: 'Lemonade', price: '$2.75' },
    { name: 'Milk (Whole, Chocolate, Strawberry)', price: '$2.00' },
    { name: 'Apple Cider (Seasonal)', price: '$3.50' }
  ],

  breakfast: [
    { name: 'Egg & Cheese Croissant', price: '$5.50' },
    { name: 'Bacon Breakfast Sandwich', price: '$6.25' },
    { name: 'Avocado Toast', price: '$5.75' },
    { name: 'Yogurt Parfait', price: '$4.50' }
  ]
};
