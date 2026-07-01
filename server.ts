import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { MenuItem, Reservation, Review, ContactMessage } from './src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Paths for JSON database files
const DATA_DIR = path.join(process.cwd(), 'data');
const MENU_FILE = path.join(DATA_DIR, 'menu.json');
const RESERVATIONS_FILE = path.join(DATA_DIR, 'reservations.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const CONTACT_FILE = path.join(DATA_DIR, 'contact.json');

// Ensure database directory and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Menu Seed (Exact items & prices parsed from Ubaid Fast Food menu images)
const INITIAL_MENU: MenuItem[] = [
  // BBQ & GRILLS
  { id: 'bbq-1', name: 'Behari Chicken Tikka (Leg)', category: 'BBQ & Grills', price: 380, isChefSpecial: true, isFeatured: true, isAvailable: true, image: 'bbqDish', description: 'Karachi-style spicy, melt-in-your-mouth chicken tikka leg piece, marinated with authentic Behari spices.' },
  { id: 'bbq-2', name: 'Behari Chicken Tikka (Chest)', category: 'BBQ & Grills', price: 450, isChefSpecial: true, isFeatured: true, isAvailable: true, image: 'bbqDish', description: 'Karachi-style spicy and rich chicken tikka breast piece, grilled over coals with special spices.' },
  { id: 'bbq-3', name: 'Malai Tikka (Chest)', category: 'BBQ & Grills', price: 470, isChefSpecial: true, isAvailable: true, description: 'Creamy and mild chicken tikka chest piece marinated in cream, milk, and soft green chilies.' },
  { id: 'bbq-4', name: 'Malai Boti Plate', category: 'BBQ & Grills', price: 550, isFeatured: true, isAvailable: true, description: 'Platter of ultra-soft chicken boneless chunks marinated in a premium creamy spice blend.' },
  { id: 'bbq-5', name: 'Chicken Boti Plate', category: 'BBQ & Grills', price: 550, isAvailable: true, description: 'Charcoal-grilled traditional spicy boneless chicken skewers.' },
  { id: 'bbq-6', name: 'Gola Kabab Plate', category: 'BBQ & Grills', price: 450, isAvailable: true, description: 'Soft, melt-in-your-mouth minced beef bolls flavored with raw papaya and cardamom.' },
  { id: 'bbq-7', name: 'Daga Kabab Plate', category: 'BBQ & Grills', price: 450, isAvailable: true, description: 'Traditional thread-wrapped soft beef kababs, charcoal smoked.' },
  { id: 'bbq-8', name: 'Seekh Kabab Plate', category: 'BBQ & Grills', price: 450, isAvailable: true, description: 'Four pieces of flame-grilled minced beef seekh kababs.' },
  { id: 'bbq-9', name: 'Reshmi Kabab Plate', category: 'BBQ & Grills', price: 500, isAvailable: true, description: 'Delicate, buttery minced chicken kababs seasoned with coriander and butter.' },

  // ROLLS
  { id: 'roll-1', name: 'Beef Seekh Kabab Roll', category: 'Rolls', price: 200, isFeatured: true, isAvailable: true, description: 'Flame-grilled beef seekh kabab wrapped in crispy golden paratha with onions and green chutney.' },
  { id: 'roll-2', name: 'Beef Seekh Mayo Roll', category: 'Rolls', price: 230, isAvailable: true, description: 'Beef seekh kabab roll loaded with garlic mayo sauce.' },
  { id: 'roll-3', name: 'Chicken Boti Roll', category: 'Rolls', price: 200, isAvailable: true, description: 'Spicy chicken boti wrapped in soft paratha with tangy spices.' },
  { id: 'roll-4', name: 'Chicken Mayo Roll', category: 'Rolls', price: 230, isFeatured: true, isAvailable: true, description: 'All-time favorite chicken boti roll loaded with premium mayonnaise and chutney.' },
  { id: 'roll-5', name: 'Malai Boti Roll', category: 'Rolls', price: 200, isAvailable: true, description: 'Creamy chicken malai boti rolled in paratha with a splash of lime.' },
  { id: 'roll-6', name: 'Malai Mayo Roll', category: 'Rolls', price: 230, isAvailable: true, description: 'Malai boti paratha roll layered with extra cream mayo.' },
  { id: 'roll-7', name: 'Reshmi Kabab Roll', category: 'Rolls', price: 200, isAvailable: true, description: 'Chicken reshmi kabab rolled elegantly inside paratha.' },
  { id: 'roll-8', name: 'Reshmi Kabab Mayo Roll', category: 'Rolls', price: 230, isAvailable: true, description: 'Chicken reshmi kabab roll with heavy garlic-mayo spread.' },

  // BURGERS & BROAST
  { id: 'burger-1', name: 'Zinger Burger', category: 'Burgers & Broast', price: 400, isFeatured: true, isAvailable: true, image: 'zingerBurger', description: 'Crispy deep-fried chicken breast, signature spicy sauce, iceberg lettuce, toasted bun.' },
  { id: 'burger-2', name: 'Zinger (Mayo) Burger', category: 'Burgers & Broast', price: 430, isAvailable: true, image: 'zingerBurger', description: 'Our classic zinger loaded with smooth, rich mayo.' },
  { id: 'burger-3', name: 'Zinger (Cheese) Burger', category: 'Burgers & Broast', price: 450, isChefSpecial: true, isAvailable: true, image: 'zingerBurger', description: 'Zinger burger with a melting cheddar cheese slice.' },
  { id: 'burger-4', name: 'Zinger Jumbo Burger', category: 'Burgers & Broast', price: 650, isAvailable: true, description: 'Double crispy chicken patties with double cheese and heavy sauce.' },
  { id: 'burger-5', name: 'Chicken Burger', category: 'Burgers & Broast', price: 350, isAvailable: true, description: 'Savory grilled ground chicken patty with dressing and lettuce.' },
  { id: 'burger-6', name: 'Chicken (Cheese) Burger', category: 'Burgers & Broast', price: 400, isAvailable: true, description: 'Chicken burger topped with high-melt cheddar cheese.' },
  { id: 'burger-7', name: 'Beef Burger', category: 'Burgers & Broast', price: 350, isAvailable: true, description: 'Juicy, flame-grilled beef patty, onions, pickles, burger sauce.' },
  { id: 'burger-8', name: 'Beef (Cheese) Burger', category: 'Burgers & Broast', price: 400, isAvailable: true, description: 'Flame-grilled beef burger with a rich melted cheese slice.' },
  { id: 'broast-1', name: 'Chest Broast', category: 'Burgers & Broast', price: 500, isChefSpecial: true, isFeatured: true, isAvailable: true, description: 'Deep-fried golden, crispy chicken chest piece served with garlic sauce and fries.' },
  { id: 'broast-2', name: 'Chest Mayo Broast', category: 'Burgers & Broast', price: 550, isAvailable: true, description: 'Crispy chest broast drenched in garlic mayo sauce.' },
  { id: 'broast-3', name: 'Leg Broast', category: 'Burgers & Broast', price: 430, isAvailable: true, description: 'Crispy deep-fried chicken leg piece with bun, garlic sauce, and golden fries.' },

  // CHINESE & RICE
  { id: 'chinese-1', name: 'Egg Fried Rice', category: 'Chinese & Rice', price: 400, isAvailable: true, description: 'Classic wok-tossed jasmine rice with scrambled egg, spring onions, and soy.' },
  { id: 'chinese-2', name: 'Chicken Fried Rice', category: 'Chinese & Rice', price: 450, isFeatured: true, isAvailable: true, description: 'Stir-fried rice with tender chicken chunks, spring vegetables, and seasonings.' },
  { id: 'chinese-3', name: 'Singaporian Rice', category: 'Chinese & Rice', price: 700, isChefSpecial: true, isFeatured: true, isAvailable: true, description: 'Layers of rice, spicy stir-fried chicken noodles, sautéed veggies, topped with garlic-mayo sauce.' },
  { id: 'chinese-4', name: 'Chicken Chowmein (Full)', category: 'Chinese & Rice', price: 600, isFeatured: true, isAvailable: true, description: 'Classic full-sized wok-tossed chowmein with heavy chicken and vegetable strips.' },
  { id: 'chinese-5', name: 'Chicken Chowmein (Half)', category: 'Chinese & Rice', price: 350, isAvailable: true, description: 'Half portion of our mouthwatering chicken vegetable noodles.' },
  { id: 'chinese-6', name: 'Chicken Chilli Dry with Rice', category: 'Chinese & Rice', price: 650, isChefSpecial: true, isAvailable: true, description: 'Spicy wok-fried chicken sliced with green chilies and ginger, served with fried rice.' },

  // PIZZAS & PASTAS
  { id: 'pizza-1', name: 'Small Pizza', category: 'Pizzas & Pastas', price: 350, isAvailable: true, image: 'pizza', description: 'Indulge in our 6-inch hand-tossed pizza. Pick your choice of flavor (Tikka, Fajita, Malai Boti etc.).' },
  { id: 'pizza-2', name: 'Regular Pizza', category: 'Pizzas & Pastas', price: 650, isFeatured: true, isAvailable: true, image: 'pizza', description: '9-inch classic pizza loaded with dynamic toppings and rich mozzarella cheese.' },
  { id: 'pizza-3', name: 'Large Pizza', category: 'Pizzas & Pastas', price: 1000, isAvailable: true, image: 'pizza', description: '12-inch massive shareable family pizza with rich marinara and fresh cheese.' },
  { id: 'pizza-4', name: 'Ubaid Special Pizza', category: 'Pizzas & Pastas', price: 1200, isChefSpecial: true, isFeatured: true, isAvailable: true, image: 'pizza', description: 'Our crown-jewel pizza with extra creamy sauce, loaded Tikka & Fajita meats, and stuffed cheese crust.' },
  { id: 'pasta-1', name: 'Chicken Creamy Pasta (Full)', category: 'Pizzas & Pastas', price: 650, isChefSpecial: true, isFeatured: true, isAvailable: true, image: 'pasta', description: 'Rich penne pasta cooked in delicious, heavy white cream sauce, mushrooms, and grilled chicken.' },
  { id: 'pasta-2', name: 'Chicken Creamy Lazaniya (Full)', category: 'Pizzas & Pastas', price: 600, isAvailable: true, image: 'pasta', description: 'Layered pasta sheets with minced chicken, creamy white sauce, and bubbling baked mozzarella cheese.' },

  // SANDWICHES
  { id: 'sandwich-1', name: 'Club Sandwich', category: 'Sandwiches', price: 370, isFeatured: true, isAvailable: true, description: 'Double-decker toasted bread filled with shredded chicken, boiled egg, cheese, lettuce, and mayo, with fries.' },
  { id: 'sandwich-2', name: 'Bar BBQ Club Sandwich', category: 'Sandwiches', price: 500, isAvailable: true, description: 'Toasted club sandwich with a smoky charcoal-barbeque chicken filling.' },
  { id: 'sandwich-3', name: 'Malai Club Sandwich', category: 'Sandwiches', price: 500, isChefSpecial: true, isAvailable: true, description: 'Our signature rich and creamy chicken malai filling layered between toasted bread.' },
  { id: 'sandwich-4', name: 'Chicken (Mayo) Sandwich', category: 'Sandwiches', price: 370, isAvailable: true, description: 'Simple, heavy-filled chicken breast chunks tossed in mayo and black pepper.' },

  // FRIES & PIZZA FRIES
  { id: 'fries-1', name: 'Plain Fries', category: 'Fries & Pizza Fries', price: 150, isAvailable: true, description: 'Golden, crispy, salted fresh potato fries.' },
  { id: 'fries-2', name: 'Masala Fries', category: 'Fries & Pizza Fries', price: 150, isAvailable: true, description: 'Fresh fries dusted heavily with traditional hot chaat masala.' },
  { id: 'fries-3', name: 'Cheese Fries (Full)', category: 'Fries & Pizza Fries', price: 450, isAvailable: true, description: 'Hot golden fries loaded with high-melt liquid yellow cheese.' },
  { id: 'fries-4', name: 'Pizza Fries (Full)', category: 'Fries & Pizza Fries', price: 550, isChefSpecial: true, isFeatured: true, isAvailable: true, image: 'pizzaFries', description: 'Oven-baked tray of crispy fries topped with pizza sauce, chicken boti chunks, jalapeños, and gooey melted mozzarella.' },
  { id: 'fries-5', name: 'Pizza Bar BBQ Fries (Full)', category: 'Fries & Pizza Fries', price: 600, isChefSpecial: true, isAvailable: true, image: 'pizzaFries', description: 'Fries topped with smoky BBQ chicken boti, BBQ sauce, and heavy melted cheese, baked to perfection.' },

  // SPECIAL MENU
  { id: 'spec-1', name: 'Ubaid Gyro Roll', category: 'Special Menu', price: 700, isChefSpecial: true, isAvailable: true, image: 'rolls', description: 'Greek pita bread loaded with flame-shaved spicy chicken boti, onions, and heavy yogurt-garlic sauce.' },
  { id: 'spec-2', name: 'Calizone', category: 'Special Menu', price: 1000, isAvailable: true, description: 'Oven-baked crescent-shaped pizza pocket stuffed with chicken, mushrooms, onions, and loads of cheese.' },
  { id: 'spec-3', name: 'Alfredo Pasta', category: 'Special Menu', price: 700, isAvailable: true, image: 'pasta', description: 'Silky fettuccine tossed with rich butter, heavy cream, parmesan, and grilled chicken strips.' },
  { id: 'spec-4', name: 'Shawarma Lava Pizza', category: 'Special Menu', price: 600, isChefSpecial: true, isFeatured: true, isAvailable: true, image: 'pizza', description: 'A unique pizza crust loaded with spiced chicken shawarma chunks, topped with extra-rich liquid cheese lava.' },

  // SIDES & BREADS
  { id: 'side-1', name: 'Chapati', category: 'Sides & Breads', price: 15, isAvailable: true, description: 'Fresh, soft wheat chapati cooked on a hot tawa.' },
  { id: 'side-2', name: 'Puri Paratha Full', category: 'Sides & Breads', price: 100, isAvailable: true, description: 'Deep-fried, ultra-crispy, golden flaky flatbread — the perfect match for BBQ!' },
  { id: 'side-3', name: 'Raita', category: 'Sides & Breads', price: 30, isAvailable: true, description: 'Cool and tangy yogurt blended with green mint and cumin.' }
];

const INITIAL_REVIEWS: Review[] = [
  { id: 'rev-1', name: 'Muhammad Ali', rating: 5, comment: 'Ubaid Fast Food is hands down the best place in Liaquatabad! Their Behari Chicken Tikka is extremely soft and spicy, and the Puri Paratha is so crispy. Highly recommended for family dining!', isApproved: true, createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'rev-2', name: 'Ayesha Khan', rating: 5, comment: 'We ordered their Pizza Fries and Shawarma Lava Pizza. Oh my God, the cheese pull was spectacular! Very fast service and extremely affordable prices.', isApproved: true, createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'rev-3', name: 'Zohaib Ahmed', rating: 4, comment: 'Their Beef Seekh Kabab Roll is legendary. For Rs. 200, it is a absolute steal! Clean seating and friendly staff.', isApproved: true, createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() }
];

// Read/Write helper utilities
const readData = <T>(filePath: string, defaultData: T): T => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return defaultData;
  }
};

const writeData = <T>(filePath: string, data: T): void => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
  }
};

// Seed initial files if they don't exist
readData<MenuItem[]>(MENU_FILE, INITIAL_MENU);
readData<Reservation[]>(RESERVATIONS_FILE, []);
readData<Review[]>(REVIEWS_FILE, INITIAL_REVIEWS);
readData<ContactMessage[]>(CONTACT_FILE, []);

// API ROUTE HANDLERS

// 1. Menu API
app.get('/api/menu', (req, res) => {
  const menu = readData<MenuItem[]>(MENU_FILE, INITIAL_MENU);
  res.json(menu);
});

app.post('/api/menu', (req, res) => {
  const menu = readData<MenuItem[]>(MENU_FILE, INITIAL_MENU);
  const newItem = {
    ...req.body,
    id: req.body.id || 'menu-' + Date.now(),
    isAvailable: req.body.isAvailable !== undefined ? req.body.isAvailable : true
  } as MenuItem;
  
  const existingIndex = menu.findIndex(item => item.id === newItem.id);
  if (existingIndex > -1) {
    menu[existingIndex] = newItem;
  } else {
    menu.push(newItem);
  }
  
  writeData(MENU_FILE, menu);
  res.json({ success: true, item: newItem });
});

app.delete('/api/menu/:id', (req, res) => {
  const menu = readData<MenuItem[]>(MENU_FILE, INITIAL_MENU);
  const filtered = menu.filter(item => item.id !== req.params.id);
  writeData(MENU_FILE, filtered);
  res.json({ success: true });
});

// 2. Reservations API
app.get('/api/reservations', (req, res) => {
  const reservations = readData<Reservation[]>(RESERVATIONS_FILE, []);
  res.json(reservations);
});

app.post('/api/reservations', (req, res) => {
  const reservations = readData<Reservation[]>(RESERVATIONS_FILE, []);
  const newBooking: Reservation = {
    id: 'res-' + Date.now(),
    name: req.body.name,
    phone: req.body.phone,
    date: req.body.date,
    time: req.body.time,
    guests: Number(req.body.guests),
    specialRequest: req.body.specialRequest || '',
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  reservations.unshift(newBooking); // Put newest first
  writeData(RESERVATIONS_FILE, reservations);
  res.json({ success: true, reservation: newBooking });
});

app.post('/api/reservations/:id/status', (req, res) => {
  const reservations = readData<Reservation[]>(RESERVATIONS_FILE, []);
  const { status } = req.body;
  const index = reservations.findIndex(r => r.id === req.params.id);
  if (index > -1) {
    reservations[index].status = status;
    writeData(RESERVATIONS_FILE, reservations);
    res.json({ success: true, reservation: reservations[index] });
  } else {
    res.status(404).json({ error: 'Reservation not found' });
  }
});

// 3. Reviews API
app.get('/api/reviews', (req, res) => {
  const reviews = readData<Review[]>(REVIEWS_FILE, INITIAL_REVIEWS);
  res.json(reviews.filter(r => r.isApproved));
});

app.post('/api/reviews', (req, res) => {
  const reviews = readData<Review[]>(REVIEWS_FILE, INITIAL_REVIEWS);
  const newReview: Review = {
    id: 'rev-' + Date.now(),
    name: req.body.name,
    rating: Number(req.body.rating),
    comment: req.body.comment,
    isApproved: true, // Auto-approve for ease of review in AI Studio, can be toggled by admin
    createdAt: new Date().toISOString()
  };
  
  reviews.unshift(newReview);
  writeData(REVIEWS_FILE, reviews);
  res.json({ success: true, review: newReview });
});

// 4. Contact API
app.post('/api/contact', (req, res) => {
  const contacts = readData<ContactMessage[]>(CONTACT_FILE, []);
  const newMessage: ContactMessage = {
    id: 'msg-' + Date.now(),
    name: req.body.name,
    email: req.body.email || '',
    phone: req.body.phone,
    message: req.body.message,
    createdAt: new Date().toISOString()
  };
  
  contacts.unshift(newMessage);
  writeData(CONTACT_FILE, contacts);
  res.json({ success: true, message: newMessage });
});

// Admin list APIs
app.get('/api/admin/contacts', (req, res) => {
  const contacts = readData<ContactMessage[]>(CONTACT_FILE, []);
  res.json(contacts);
});

// INTEGRATE VITE FOR SPA AND ASSETS
const startServer = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
