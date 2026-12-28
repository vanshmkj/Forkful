const img = (id, w = 800, h = 600) => `https://images.pexels.com/photos/${id}/pexels-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
export const categories = [
    { id: 'c1', name: 'Pizza', icon: '🍕', color: 'from-orange-400 to-red-400', count: 248 },
    { id: 'c2', name: 'Burgers', icon: '🍔', color: 'from-amber-400 to-orange-400', count: 312 },
    { id: 'c3', name: 'Sushi', icon: '🍣', color: 'from-rose-400 to-pink-400', count: 156 },
    { id: 'c4', name: 'Biryani', icon: '🍛', color: 'from-yellow-400 to-orange-400', count: 198 },
    { id: 'c5', name: 'Desserts', icon: '🍰', color: 'from-pink-400 to-rose-400', count: 174 },
    { id: 'c6', name: 'Healthy', icon: '🥗', color: 'from-green-400 to-emerald-400', count: 142 },
    { id: 'c7', name: 'Coffee', icon: '☕', color: 'from-amber-500 to-yellow-500', count: 89 },
    { id: 'c8', name: 'Chinese', icon: '🥡', color: 'from-red-400 to-rose-500', count: 267 },
    { id: 'c9', name: 'Mexican', icon: '🌮', color: 'from-lime-400 to-green-400', count: 121 },
    { id: 'c10', name: 'Korean', icon: '🍱', color: 'from-orange-400 to-amber-500', count: 98 },
];
const menuBuilder = (rId) => [
    {
        id: `${rId}-best`,
        name: 'Bestsellers',
        items: [
            { id: `${rId}-b1`, name: 'Margherita Classic', description: 'Fresh mozzarella, basil, San Marzano tomato sauce on a hand-stretched crust.', price: 12.99, image: img('7085875'), category: 'Pizza', rating: 4.8, isVeg: true, isBestseller: true, isPopular: true, customizable: true, spiceLevel: 'mild' },
            { id: `${rId}-b2`, name: 'Truffle Mushroom', description: 'Wild mushrooms, truffle oil, fontina, arugula.', price: 18.5, image: img('4518843'), category: 'Pizza', rating: 4.7, isVeg: true, isBestseller: true, customizable: true },
        ],
    },
    {
        id: `${rId}-mains`,
        name: 'Main Course',
        items: [
            { id: `${rId}-m1`, name: 'Spicy Arrabbiata Pasta', description: 'Penne in a fiery tomato-garlic sauce with chili flakes.', price: 14.99, image: img('14386794'), category: 'Pasta', rating: 4.6, isVeg: true, isPopular: true, spiceLevel: 'hot', customizable: true },
            { id: `${rId}-m2`, name: 'Grilled Salmon', description: 'Atlantic salmon, lemon butter, asparagus, dill.', price: 22.99, image: img('1640777'), category: 'Seafood', rating: 4.9, isVeg: false, isPopular: true },
            { id: `${rId}-m3`, name: 'Chicken Alfredo', description: 'Creamy parmesan sauce, fettuccine, grilled chicken.', price: 16.99, image: img('4518843'), category: 'Pasta', rating: 4.5, isVeg: false, spiceLevel: 'mild' },
        ],
    },
    {
        id: `${rId}-sides`,
        name: 'Sides & Starters',
        items: [
            { id: `${rId}-s1`, name: 'Garlic Bread', description: 'Toasted ciabatta, garlic butter, mozzarella.', price: 6.99, image: img('7085875'), category: 'Sides', rating: 4.4, isVeg: true },
            { id: `${rId}-s2`, name: 'Crispy Calamari', description: 'Lightly fried squid, marinara dip.', price: 9.99, image: img('5491011'), category: 'Starters', rating: 4.3, isVeg: false },
        ],
    },
    {
        id: `${rId}-desserts`,
        name: 'Desserts',
        items: [
            { id: `${rId}-d1`, name: 'Tiramisu', description: 'Espresso-soaked ladyfingers, mascarpone, cocoa.', price: 7.99, image: img('6880219'), category: 'Dessert', rating: 4.9, isVeg: true, isBestseller: true },
            { id: `${rId}-d2`, name: 'Chocolate Lava Cake', description: 'Warm molten center, vanilla bean gelato.', price: 8.5, image: img('45202'), category: 'Dessert', rating: 4.8, isVeg: true, isPopular: true },
        ],
    },
];
export const restaurants = [
    {
        id: 'r1', name: 'Bella Tavola', image: img('1279330'), cuisines: ['Italian', 'Mediterranean'], rating: 4.8, reviewCount: 2431, deliveryTime: '25-35 min', deliveryFee: 0, priceLevel: 2, promoted: true, badge: 'Free Delivery', distance: '1.2 km', tags: ['Pure Veg', 'Italian'], description: 'Authentic Italian kitchen serving hand-tossed pizzas, fresh pasta, and wood-fired specialties since 1998.', address: '142 Cobblestone Lane, Heritage District', phone: '+1 (415) 555-0142', hours: '11:00 AM – 11:00 PM', menu: menuBuilder('r1'), offers: ['50% OFF up to $12', 'Free dessert on orders above $30'],
    },
    {
        id: 'r2', name: 'Sakura House', image: img('1581388253'), cuisines: ['Japanese', 'Korean'], rating: 4.7, reviewCount: 1892, deliveryTime: '30-40 min', deliveryFee: 2.99, priceLevel: 3, badge: 'Top Rated', distance: '2.4 km', tags: ['Sushi', 'Ramen'], description: 'Edomae-style sushi and ramen crafted by Tokyo-trained chefs. Omakase available.', address: '88 Lantern Street, Eastside', phone: '+1 (415) 555-0188', hours: '12:00 PM – 10:30 PM', menu: menuBuilder('r2'), offers: ['20% OFF on first order'],
    },
    {
        id: 'r3', name: 'Spice Route', image: img('1279330'), cuisines: ['Indian', 'Thai'], rating: 4.6, reviewCount: 3201, deliveryTime: '35-45 min', deliveryFee: 1.99, priceLevel: 2, promoted: true, badge: 'Trending', distance: '3.1 km', tags: ['Biryani', 'Curry'], description: 'A journey through regional Indian and Thai flavors — from royal biryanis to fragrant curries.', address: '7 Marigold Avenue, Spice Quarter', phone: '+1 (415) 555-0207', hours: '10:30 AM – 11:30 PM', menu: menuBuilder('r3'), offers: ['Buy 1 Get 1 Free on Biryani'],
    },
    {
        id: 'r4', name: 'El Fuego', image: img('1581388253'), cuisines: ['Mexican'], rating: 4.5, reviewCount: 1567, deliveryTime: '20-30 min', deliveryFee: 0, priceLevel: 1, badge: 'Free Delivery', distance: '0.8 km', tags: ['Tacos', 'Burritos'], description: 'Street-style tacos, loaded burritos, and house-made salsas with a modern twist.', address: '23 Cactus Court, Mercado', phone: '+1 (415) 555-0123', hours: '11:00 AM – 12:00 AM', menu: menuBuilder('r4'), offers: ['30% OFF on combos'],
    },
    {
        id: 'r5', name: 'Green Bowl', image: img('1279330'), cuisines: ['American', 'Mediterranean'], rating: 4.7, reviewCount: 987, deliveryTime: '15-25 min', deliveryFee: 1.49, priceLevel: 2, badge: 'Healthy', distance: '1.5 km', tags: ['Salads', 'Bowls'], description: 'Build-your-own grain bowls, superfood salads, and cold-pressed juices.', address: '55 Garden Walk, Greenway', phone: '+1 (415) 555-0155', hours: '8:00 AM – 9:00 PM', menu: menuBuilder('r5'), offers: ['Free juice on orders above $20'],
    },
    {
        id: 'r6', name: 'Dragon Wok', image: img('1581388253'), cuisines: ['Chinese', 'Korean'], rating: 4.4, reviewCount: 2103, deliveryTime: '30-40 min', deliveryFee: 2.49, priceLevel: 1, badge: 'Popular', distance: '2.0 km', tags: ['Noodles', 'Dim Sum'], description: 'Wok-fired classics, hand-pulled noodles, and delicate dim sum baskets.', address: '101 Lantern Row, Chinatown', phone: '+1 (415) 555-0101', hours: '11:30 AM – 10:00 PM', menu: menuBuilder('r6'), offers: ['15% OFF on orders above $25'],
    },
    {
        id: 'r7', name: 'The Burger Atelier', image: img('1279330'), cuisines: ['American'], rating: 4.8, reviewCount: 4521, deliveryTime: '20-30 min', deliveryFee: 0, priceLevel: 2, promoted: true, badge: 'Free Delivery', distance: '1.8 km', tags: ['Burgers', 'Shakes'], description: 'Craft burgers with dry-aged beef, brioche buns, and legendary milkshakes.', address: '9 Grill Street, Downtown', phone: '+1 (415) 555-0199', hours: '11:00 AM – 1:00 AM', menu: menuBuilder('r7'), offers: ['Free shake with any combo'],
    },
    {
        id: 'r8', name: 'Maison Laurent', image: img('1581388253'), cuisines: ['French', 'Mediterranean'], rating: 4.9, reviewCount: 743, deliveryTime: '40-50 min', deliveryFee: 3.99, priceLevel: 3, badge: 'Premium', distance: '4.2 km', tags: ['Fine Dining', 'Wine'], description: 'Michelin-inspired French cuisine — coq au vin, duck confit, and patisserie.', address: '12 Rue Belle, Old Town', phone: '+1 (415) 555-0212', hours: '5:00 PM – 11:00 PM', menu: menuBuilder('r8'), offers: ['Complimentary appetizer'],
    },
    {
        id: 'r9', name: 'Seoul Kitchen', image: img('1279330'), cuisines: ['Korean'], rating: 4.6, reviewCount: 1342, deliveryTime: '25-35 min', deliveryFee: 1.99, priceLevel: 2, badge: 'Trending', distance: '2.7 km', tags: ['BBQ', 'Bibimbap'], description: 'Korean BBQ, bibimbap, and banchan made with family recipes.', address: '34 Kimchi Lane, Koreatown', phone: '+1 (415) 555-0234', hours: '11:00 AM – 10:00 PM', menu: menuBuilder('r9'), offers: ['Free banchan platter'],
    },
    {
        id: 'r10', name: 'Pasta Paradiso', image: img('1581388253'), cuisines: ['Italian'], rating: 4.5, reviewCount: 1678, deliveryTime: '30-40 min', deliveryFee: 0, priceLevel: 1, badge: 'Free Delivery', distance: '1.1 km', tags: ['Pasta', 'Pizza'], description: 'Fresh pasta daily, wood-fired pizzas, and a cozy neighborhood vibe.', address: '67 Vine Street, Little Italy', phone: '+1 (415) 555-0167', hours: '11:00 AM – 10:00 PM', menu: menuBuilder('r10'), offers: ['2 for 1 pasta Tuesdays'],
    },
    {
        id: 'r11', name: 'Bangkok Bites', image: img('1279330'), cuisines: ['Thai'], rating: 4.7, reviewCount: 1102, deliveryTime: '25-35 min', deliveryFee: 2.49, priceLevel: 2, badge: 'Top Rated', distance: '2.3 km', tags: ['Pad Thai', 'Curry'], description: 'Authentic Thai street food — pad thai, green curry, and mango sticky rice.', address: '18 Orchid Road, Riverside', phone: '+1 (415) 555-0118', hours: '11:00 AM – 10:30 PM', menu: menuBuilder('r11'), offers: ['Free Thai iced tea'],
    },
    {
        id: 'r12', name: 'Smoke & Fire', image: img('1581388253'), cuisines: ['American'], rating: 4.6, reviewCount: 2890, deliveryTime: '30-45 min', deliveryFee: 1.99, priceLevel: 2, badge: 'BBQ', distance: '3.5 km', tags: ['BBQ', 'Ribs'], description: 'Slow-smoked brisket, St. Louis ribs, and house-made sauces.', address: '44 Hickory Lane, Smokehouse District', phone: '+1 (415) 555-0144', hours: '12:00 PM – 11:00 PM', menu: menuBuilder('r12'), offers: ['Free cornbread with platter'],
    },
];
export const trendingDishes = restaurants.flatMap(r => r.menu[0].items).slice(0, 10).map((f, i) => ({
    ...f,
    restaurantId: restaurants[i % restaurants.length].id,
    restaurantName: restaurants[i % restaurants.length].name,
}));
export const reviews = [
    { id: 'rv1', name: 'Aisha Khan', avatar: img('774909', 200, 200), rating: 5, date: '2 days ago', text: 'The delivery was lightning fast and the food arrived piping hot. The truffle pizza from Bella Tavola was absolutely divine — easily the best I have had this year!', restaurantName: 'Bella Tavola', helpful: 42 },
    { id: 'rv2', name: 'Marcus Chen', avatar: img('220453', 200, 200), rating: 5, date: '5 days ago', text: 'Forkful has completely replaced cooking for me. The app is gorgeous, the tracking is accurate, and the restaurant selection is unmatched in the city.', restaurantName: 'Sakura House', helpful: 28 },
    { id: 'rv3', name: 'Priya Sharma', avatar: img('733872', 200, 200), rating: 4, date: '1 week ago', text: 'Love the offers page — saved $15 on my last order with a combo deal. The biryani from Spice Route was flavorful and the portion was generous.', restaurantName: 'Spice Route', helpful: 19 },
    { id: 'rv4', name: 'James O\'Brien', avatar: img('1681010', 200, 200), rating: 5, date: '1 week ago', text: 'The order tracking is next level. I could see exactly when my food was picked up and the ETA was spot on. The delivery partner was friendly too.', restaurantName: 'The Burger Atelier', helpful: 35 },
    { id: 'rv5', name: 'Sofia Martinez', avatar: img('415829', 200, 200), rating: 5, date: '2 weeks ago', text: 'As someone with dietary restrictions, the customization options are a lifesaver. I could specify no onion, extra cheese, and it was perfect.', restaurantName: 'El Fuego', helpful: 22 },
    { id: 'rv6', name: 'Liam Murphy', avatar: img('1043471', 200, 200), rating: 4, date: '3 weeks ago', text: 'The healthy bowls from Green Bowl are my go-to lunch. Fresh, colorful, and actually filling. The app makes reordering my favorites effortless.', restaurantName: 'Green Bowl', helpful: 15 },
];
export const offers = [
    { id: 'o1', title: '50% Off Your First Order', description: 'New users get half off on orders above $15. No code needed — applied automatically at checkout.', code: 'WELCOME50', discount: '50%', color: 'from-primary to-accent', icon: 'gift', minOrder: 15, expiry: 'Dec 31, 2026', type: 'promo' },
    { id: 'o2', title: 'Free Delivery Weekend', description: 'Enjoy zero delivery fees on all orders this weekend. Because great food should come to you, free.', code: 'FREEDEL', discount: 'Free Delivery', color: 'from-accent to-primary', icon: 'truck', minOrder: 10, expiry: 'This weekend', type: 'coupon' },
    { id: 'o3', title: 'Festival Feast Combo', description: 'Get a main, side, and dessert from participating restaurants for a special combo price.', code: 'FESTIVE40', discount: '40% OFF', color: 'from-primary-600 to-accent-600', icon: 'sparkles', minOrder: 25, expiry: 'Jan 15, 2026', type: 'festival' },
    { id: 'o4', title: 'Buy 1 Get 1 Biryani', description: 'Order any biryani from Spice Route and get a second one absolutely free. Limited time.', code: 'BIRYANI2', discount: 'BOGO', color: 'from-accent-500 to-primary-500', icon: 'utensils', minOrder: 12, expiry: 'Jan 10, 2026', type: 'combo' },
    { id: 'o5', title: '20% Off Healthy Bowls', description: 'Start the year right — 20% off all salads and grain bowls from Green Bowl.', code: 'HEALTHY20', discount: '20% OFF', color: 'from-success to-accent', icon: 'salad', minOrder: 8, expiry: 'Jan 31, 2026', type: 'promo' },
    { id: 'o6', title: 'Late Night Cravings', description: 'Order after 10 PM and get 30% off selected restaurants. Night owls, rejoice.', code: 'NIGHT30', discount: '30% OFF', color: 'from-ink to-primary', icon: 'moon', minOrder: 15, expiry: 'Ongoing', type: 'promo' },
];
export const collections = [
    { id: 'col1', title: 'Date Night Dinners', subtitle: 'Romantic spots for two', image: img('1414230', 600, 400), count: 24, gradient: 'from-rose-500/80 to-pink-500/80' },
    { id: 'col2', title: 'Quick Bites Under 20', subtitle: 'Fast delivery, great taste', image: img('2983101', 600, 400), count: 48, gradient: 'from-orange-500/80 to-amber-500/80' },
    { id: 'col3', title: 'Healthy & Fresh', subtitle: 'Nourish your body', image: img('1640777', 600, 400), count: 32, gradient: 'from-green-500/80 to-emerald-500/80' },
    { id: 'col4', title: 'Sweet Endings', subtitle: 'Desserts worth saving room for', image: img('6880219', 600, 400), count: 18, gradient: 'from-pink-500/80 to-rose-500/80' },
    { id: 'col5', title: 'Spice Lovers', subtitle: 'Bring the heat', image: img('1279330', 600, 400), count: 27, gradient: 'from-red-500/80 to-orange-500/80' },
    { id: 'col6', title: 'Family Feast', subtitle: 'Meals for the whole table', image: img('1581388253', 600, 400), count: 36, gradient: 'from-amber-500/80 to-yellow-500/80' },
];
export const popularSearches = ['Pizza', 'Biryani', 'Burgers', 'Sushi', 'Healthy Bowls', 'Desserts', 'Coffee', 'Tacos'];
export const recentSearches = ['Truffle Pizza', 'Spice Route', 'Vegan', 'Ramen', 'Green Bowl'];
export const addresses = [
    { id: 'a1', label: 'Home', line: '142 Cobblestone Lane, Apt 4B', city: 'San Francisco', pincode: '94110', isDefault: true },
    { id: 'a2', label: 'Work', line: '500 Market Street, Floor 12', city: 'San Francisco', pincode: '94105' },
    { id: 'a3', label: 'Mom\'s Place', line: '88 Oakwood Drive', city: 'Oakland', pincode: '94601' },
];
export const orderSteps = [
    { status: 'confirmed', label: 'Order Confirmed', time: '7:02 PM', done: true },
    { status: 'preparing', label: 'Preparing Your Food', time: '7:08 PM', done: true },
    { status: 'picked', label: 'Picked Up', time: '7:24 PM', done: true },
    { status: 'onway', label: 'On The Way', time: '7:28 PM', done: false },
    { status: 'delivered', label: 'Delivered', time: 'ETA 7:42 PM', done: false },
];
export const team = [
    { name: 'Elena Rossi', role: 'Founder & CEO', image: img('774909', 400, 400), bio: 'Former restaurateur on a mission to connect people through food.' },
    { name: 'David Kim', role: 'CTO', image: img('220453', 400, 400), bio: 'Ex-Google engineer building the logistics brain behind Forkful.' },
    { name: 'Amara Patel', role: 'Head of Design', image: img('733872', 400, 400), bio: 'Crafts delightful experiences with a focus on accessibility.' },
    { name: 'Tom Becker', role: 'Head of Operations', image: img('1681010', 400, 400), bio: 'Keeps the kitchens running and the deliveries on time.' },
];
export const stats = [
    { value: '12M+', label: 'Orders Delivered' },
    { value: '8,500+', label: 'Restaurant Partners' },
    { value: '320+', label: 'Cities Served' },
    { value: '4.8★', label: 'Average Rating' },
];
export const faqs = [
    { q: 'How long does delivery usually take?', a: 'Most orders arrive within 25–40 minutes depending on your location, restaurant prep time, and traffic. You can see the estimated delivery time on every restaurant page before you order.' },
    { q: 'What is the minimum order value?', a: 'There is no strict minimum, but a small order fee of $1.99 applies to orders under $8. Free delivery is available from many restaurants on orders above $15.' },
    { q: 'How do I apply a promo code?', a: 'On the cart or checkout page, tap "Apply Promo Code" and enter your code. The discount is applied instantly and you will see the updated total before you pay.' },
    { q: 'Can I schedule an order for later?', a: 'Yes. On the checkout page, select "Schedule for later" and pick a time slot up to 7 days in advance. We will deliver within the selected window.' },
    { q: 'What if my order arrives late or incorrect?', a: 'We take this seriously. Report an issue from the order tracking page within 24 hours and our support team will resolve it — often with a refund or credit.' },
    { q: 'How do refunds work?', a: 'Refunds are processed to your original payment method within 5–7 business days. For wallet credits, the refund is instant and can be used on your next order.' },
    { q: 'Is my payment information secure?', a: 'Absolutely. We use 256-bit encryption and are PCI-DSS compliant. We never store your full card number on our servers.' },
    { q: 'Can I tip the delivery partner?', a: 'Yes, you can add a tip during checkout or after delivery. 100% of tips go directly to the delivery partner.' },
];
export const supportCategories = [
    { id: 's1', title: 'Orders & Delivery', icon: 'package', count: 24, color: 'from-primary to-accent' },
    { id: 's2', title: 'Payments & Refunds', icon: 'credit-card', count: 18, color: 'from-accent to-primary' },
    { id: 's3', title: 'Account & Security', icon: 'shield', count: 12, color: 'from-success to-accent' },
    { id: 's4', title: 'Promos & Offers', icon: 'tag', count: 9, color: 'from-primary-600 to-accent-600' },
    { id: 's5', title: 'Restaurant Partner', icon: 'store', count: 15, color: 'from-ink to-primary' },
    { id: 's6', title: 'Technical Issues', icon: 'monitor', count: 7, color: 'from-accent-500 to-primary-500' },
];
