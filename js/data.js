// Static data - edit freely. Prices are in Rand (R).
// img = photo URL (Unsplash). logo = optional path to a logo file, e.g. "logos/napoli.png" (leave "" to show a brand badge).
// If an image can't load, the app falls back to the emoji in e.
const HERO=[["1513104890138-7c749659a591","🍕"],["1568901346375-23c9450c58cd","🍔"],["1512621776951-a57141f2eefd","🥗"],["1578985545062-69928b1d9587","🍰"],["1572490122747-3968b75cc699","🥤"],["1626700051175-6818013e1d4f","🌯"]].map(([i,e])=>({e,img:"https://images.unsplash.com/photo-"+i+"?auto=format&fit=crop&w=400&q=70"}));
const CATS=[{n:"Pizza",e:"🍕"},{n:"Burgers",e:"🍔"},{n:"Fast Food",e:"🌭"},{n:"Desserts",e:"🍰"},{n:"Beverages",e:"🥤"},{n:"Healthy Meals",e:"🥗"}];
const RESTS=[
{id:1,name:"Napoli Corner",cuisine:"Italian",rating:4.7,time:"25-35 min",open:true,e:"🍕",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=640&q=70",color:"#c0392b",logo:""},
{id:2,name:"Grill House 27",cuisine:"Burgers & Grill",rating:4.5,time:"20-30 min",open:true,e:"🍔",img:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=640&q=70",color:"#d35400",logo:""},
{id:3,name:"Green Bowl",cuisine:"Healthy",rating:4.8,time:"15-25 min",open:true,e:"🥗",img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=640&q=70",color:"#1f6b4a",logo:""},
{id:4,name:"Sweet Tooth Bakery",cuisine:"Desserts",rating:4.6,time:"30-40 min",open:false,e:"🧁",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=640&q=70",color:"#8e44ad",logo:""},
{id:5,name:"Street Bites",cuisine:"Fast Food",rating:4.2,time:"15-20 min",open:true,e:"🌭",img:"https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=640&q=70",color:"#e0a100",logo:""},
{id:6,name:"Sip & Chill",cuisine:"Beverages",rating:4.4,time:"10-20 min",open:true,e:"🥤",img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=640&q=70",color:"#2980b9",logo:""}];
const FOODS=[
{id:1,r:1,n:"Margherita Pizza",c:"Pizza",price:89,pop:95,rating:4.7,e:"🍕",img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=640&q=70",d:"Tomato, mozzarella and fresh basil."},
{id:2,r:1,n:"Pepperoni Pizza",c:"Pizza",price:109,pop:98,rating:4.6,e:"🍕",img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=640&q=70",d:"Spicy pepperoni on a crisp base."},
{id:3,r:1,n:"Veggie Supreme",c:"Pizza",price:99,pop:70,rating:4.3,e:"🫑",img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=640&q=70",d:"Peppers, olives, mushrooms and onion."},
{id:4,r:2,n:"Classic Cheeseburger",c:"Burgers",price:75,pop:92,rating:4.5,e:"🍔",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&q=70",d:"Beef patty, cheddar, pickles, house sauce."},
{id:5,r:2,n:"Chicken Burger",c:"Burgers",price:69,pop:80,rating:4.4,e:"🍗",img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=640&q=70",d:"Crispy chicken with lettuce and mayo."},
{id:6,r:2,n:"Loaded Fries",c:"Fast Food",price:49,pop:85,rating:4.3,e:"🍟",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=640&q=70",d:"Fries with cheese sauce and bacon bits."},
{id:7,r:5,n:"Hot Dog Combo",c:"Fast Food",price:55,pop:74,rating:4.1,e:"🌭",img:"https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=640&q=70",d:"Grilled sausage, fries and a cold drink."},
{id:8,r:5,n:"Chicken Wrap",c:"Fast Food",price:59,pop:78,rating:4.2,e:"🌯",img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=640&q=70",d:"Grilled chicken, slaw and chilli sauce."},
{id:9,r:4,n:"Chocolate Brownie",c:"Desserts",price:35,pop:88,rating:4.8,e:"🍫",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=640&q=70",d:"Fudgy brownie with chocolate chunks."},
{id:10,r:4,n:"Vanilla Cupcake",c:"Desserts",price:28,pop:66,rating:4.4,e:"🧁",img:"https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=640&q=70",d:"Soft vanilla sponge with buttercream."},
{id:11,r:4,n:"Ice Cream Sundae",c:"Desserts",price:42,pop:72,rating:4.5,e:"🍨",img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=640&q=70",d:"Three scoops, syrup and sprinkles."},
{id:12,r:6,n:"Strawberry Milkshake",c:"Beverages",price:38,pop:84,rating:4.6,e:"🥤",img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=640&q=70",d:"Thick milkshake with real strawberries."},
{id:13,r:6,n:"Fresh Orange Juice",c:"Beverages",price:25,pop:60,rating:4.3,e:"🍊",img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=640&q=70",d:"Squeezed to order, no added sugar."},
{id:14,r:6,n:"Iced Coffee",c:"Beverages",price:32,pop:76,rating:4.4,e:"🧋",img:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=640&q=70",d:"Cold brew with milk over ice."},
{id:15,r:3,n:"Quinoa Power Bowl",c:"Healthy Meals",price:89,pop:81,rating:4.8,e:"🥗",img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&q=70",d:"Quinoa, avocado, chickpeas and greens."},
{id:16,r:3,n:"Grilled Salmon Plate",c:"Healthy Meals",price:139,pop:69,rating:4.7,e:"🐟",img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=640&q=70",d:"Salmon with roasted vegetables."},
{id:17,r:3,n:"Fruit Salad Cup",c:"Healthy Meals",price:30,pop:64,rating:4.2,e:"🍓",img:"https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=640&q=70",d:"Seasonal fruit with mint."},
{id:18,r:3,n:"Veggie Wrap",c:"Healthy Meals",price:55,pop:62,rating:4.1,e:"🥙",img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=640&q=70",d:"Hummus, roasted veg and rocket."}];

// Extras (add-ons). p = price in Rand. EXCAT = default extras per category, FOODEX = override for one dish by id.
const EX={chips:{n:"Extra chips",p:25},bun:{n:"Extra bun",p:10},patty:{n:"Extra patty",p:30},cheese:{n:"Extra cheese",p:10},bacon:{n:"Bacon",p:15},
sauce:{n:"Extra sauce",p:6},dip:{n:"Garlic dipping sauce",p:8},chilli:{n:"Chilli sauce",p:5},pepperoni:{n:"Extra pepperoni",p:20},olives:{n:"Olives",p:10},
scoop:{n:"Extra scoop",p:12},choc:{n:"Chocolate sauce",p:6},sprinkles:{n:"Sprinkles",p:4},cream:{n:"Whipped cream",p:8},
shot:{n:"Extra espresso shot",p:10},oat:{n:"Oat milk",p:8},avo:{n:"Extra avocado",p:18},protein:{n:"Extra protein",p:30},dressing:{n:"Extra dressing",p:5},seeds:{n:"Seed mix",p:6}};
const EXCAT={"Pizza":["cheese","pepperoni","olives","dip","chilli"],"Burgers":["chips","bun","patty","cheese","bacon","sauce"],"Fast Food":["chips","sauce","cheese","chilli","dip"],
"Desserts":["scoop","choc","sprinkles","cream"],"Beverages":["shot","oat","cream"],"Healthy Meals":["avo","protein","dressing","seeds"]};
const FOODEX={6:["cheese","bacon","sauce","chilli"],12:["cream","choc","sprinkles"],13:[],17:["seeds"]};
