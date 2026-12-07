// Static data - edit freely. Prices are in Rand (R).
const CATS=[{n:"Pizza",e:"🍕"},{n:"Burgers",e:"🍔"},{n:"Fast Food",e:"🌭"},{n:"Desserts",e:"🍰"},{n:"Beverages",e:"🥤"},{n:"Healthy Meals",e:"🥗"}];
const RESTS=[
{id:1,name:"Napoli Corner",cuisine:"Italian",rating:4.7,time:"25-35 min",open:true,e:"🍕"},
{id:2,name:"Grill House 27",cuisine:"Burgers & Grill",rating:4.5,time:"20-30 min",open:true,e:"🍔"},
{id:3,name:"Green Bowl",cuisine:"Healthy",rating:4.8,time:"15-25 min",open:true,e:"🥗"},
{id:4,name:"Sweet Tooth Bakery",cuisine:"Desserts",rating:4.6,time:"30-40 min",open:false,e:"🧁"},
{id:5,name:"Street Bites",cuisine:"Fast Food",rating:4.2,time:"15-20 min",open:true,e:"🌭"},
{id:6,name:"Sip & Chill",cuisine:"Beverages",rating:4.4,time:"10-20 min",open:true,e:"🥤"}];
const FOODS=[
{id:1,r:1,n:"Margherita Pizza",c:"Pizza",price:89,pop:95,rating:4.7,e:"🍕",d:"Tomato, mozzarella and fresh basil."},
{id:2,r:1,n:"Pepperoni Pizza",c:"Pizza",price:109,pop:98,rating:4.6,e:"🍕",d:"Spicy pepperoni on a crisp base."},
{id:3,r:1,n:"Veggie Supreme",c:"Pizza",price:99,pop:70,rating:4.3,e:"🫑",d:"Peppers, olives, mushrooms and onion."},
{id:4,r:2,n:"Classic Cheeseburger",c:"Burgers",price:75,pop:92,rating:4.5,e:"🍔",d:"Beef patty, cheddar, pickles, house sauce."},
{id:5,r:2,n:"Chicken Burger",c:"Burgers",price:69,pop:80,rating:4.4,e:"🍗",d:"Crispy chicken with lettuce and mayo."},
{id:6,r:2,n:"Loaded Fries",c:"Fast Food",price:49,pop:85,rating:4.3,e:"🍟",d:"Fries with cheese sauce and bacon bits."},
{id:7,r:5,n:"Hot Dog Combo",c:"Fast Food",price:55,pop:74,rating:4.1,e:"🌭",d:"Grilled sausage, fries and a cold drink."},
{id:8,r:5,n:"Chicken Wrap",c:"Fast Food",price:59,pop:78,rating:4.2,e:"🌯",d:"Grilled chicken, slaw and chilli sauce."},
{id:9,r:4,n:"Chocolate Brownie",c:"Desserts",price:35,pop:88,rating:4.8,e:"🍫",d:"Fudgy brownie with chocolate chunks."},
{id:10,r:4,n:"Vanilla Cupcake",c:"Desserts",price:28,pop:66,rating:4.4,e:"🧁",d:"Soft vanilla sponge with buttercream."},
{id:11,r:4,n:"Ice Cream Sundae",c:"Desserts",price:42,pop:72,rating:4.5,e:"🍨",d:"Three scoops, syrup and sprinkles."},
{id:12,r:6,n:"Strawberry Milkshake",c:"Beverages",price:38,pop:84,rating:4.6,e:"🥤",d:"Thick milkshake with real strawberries."},
{id:13,r:6,n:"Fresh Orange Juice",c:"Beverages",price:25,pop:60,rating:4.3,e:"🍊",d:"Squeezed to order, no added sugar."},
{id:14,r:6,n:"Iced Coffee",c:"Beverages",price:32,pop:76,rating:4.4,e:"🧋",d:"Cold brew with milk over ice."},
{id:15,r:3,n:"Quinoa Power Bowl",c:"Healthy Meals",price:89,pop:81,rating:4.8,e:"🥗",d:"Quinoa, avocado, chickpeas and greens."},
{id:16,r:3,n:"Grilled Salmon Plate",c:"Healthy Meals",price:139,pop:69,rating:4.7,e:"🐟",d:"Salmon with roasted vegetables."},
{id:17,r:3,n:"Fruit Salad Cup",c:"Healthy Meals",price:30,pop:64,rating:4.2,e:"🍓",d:"Seasonal fruit with mint."},
{id:18,r:3,n:"Veggie Wrap",c:"Healthy Meals",price:55,pop:62,rating:4.1,e:"🥙",d:"Hummus, roasted veg and rocket."}];
