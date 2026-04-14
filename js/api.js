/* ============================================================
   TripGenius — Smart Local Trip Generator
   ============================================================
   Generates realistic, destination-aware travel plans entirely
   on the client side. No API key required.
   ============================================================ */

// ───── Destination Database ─────
const DEST_DB = {
  // ─── India ───
  'goa': {
    country: 'India', vibe: 'beach',
    landmarks: ['Basilica of Bom Jesus', 'Fort Aguada', 'Se Cathedral', 'Chapora Fort', 'Dudhsagar Falls'],
    activities: ['Beach hopping at Palolem & Anjuna', 'Water sports at Baga Beach', 'Spice plantation tour', 'Cruise on Mandovi River', 'Visit Old Goa churches', 'Explore Fontainhas Latin Quarter', 'Kayaking in backwaters', 'Jet skiing & parasailing'],
    food: [
      { name: 'Fisherman\'s Wharf', specialty: 'Goan seafood thali & prawn curry', priceRange: '' },
      { name: 'Gunpowder', specialty: 'South Indian meets Goan fusion', priceRange: '' },
      { name: 'Britto\'s', specialty: 'Beach shack vibes with fresh catch', priceRange: '' },
      { name: 'Vinayak Family Restaurant', specialty: 'Authentic fish thali — local favorite', priceRange: '' },
      { name: 'Curlies Beach Shack', specialty: 'Sunset views & Goan cocktails', priceRange: '' },
    ],
    hotels: [
      { name: 'Taj Holiday Village Resort', description: 'Luxury beachfront resort in Sinquerim with pool villas, spa, and private beach access', priceRange: '' },
      { name: 'Zostel Goa', description: 'Backpacker-friendly hostel in Anjuna with dorms, common kitchen, and social events', priceRange: '' },
      { name: 'La Gulls Court', description: 'Mid-range boutique hotel in Panjim near Miramar Beach with rooftop dining', priceRange: '' },
    ],
    tips: ['Rent a scooter for ₹300-400/day — it\'s the best way to explore', 'Visit beaches early morning to avoid crowds','Carry waterproof bags for monsoon season', 'Bargain at flea markets — start at 50% of asking price'],
    packing: ['Swimwear & beach towel','Sunscreen SPF 50+','Waterproof phone pouch','Light cotton clothes','Flip-flops & water shoes','Mosquito repellent','Reusable water bottle','Sunglasses & hat'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-233-7462', hospitals: ['Goa Medical College: 0832-2458700', 'Manipal Hospital Goa: 0832-6656000'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.20, activities: 0.25 },
  },
  'delhi': {
    country: 'India', vibe: 'culture',
    landmarks: ['Red Fort', 'Qutub Minar', 'India Gate', 'Humayun\'s Tomb', 'Lotus Temple', 'Akshardham Temple'],
    activities: ['Explore Chandni Chowk by rickshaw', 'Visit the majestic Red Fort', 'Stroll through Lodhi Gardens', 'Photography at Humayun\'s Tomb', 'Shopping in Connaught Place', 'Street food walk in Old Delhi', 'Visit National Museum', 'Evening at India Gate'],
    food: [
      { name: 'Karim\'s (Jama Masjid)', specialty: 'Legendary Mughlai mutton dishes since 1913', priceRange: '' },
      { name: 'Paranthe Wali Gali', specialty: 'Iconic stuffed paranthas — must-try street food', priceRange: '' },
      { name: 'Indian Accent', specialty: 'Modern Indian fine dining — globally acclaimed', priceRange: '' },
      { name: 'Natraj Dahi Bhalle', specialty: 'Famous chaat & dahi bhalle in Chandni Chowk', priceRange: '' },
      { name: 'Saravana Bhavan, CP', specialty: 'Authentic South Indian dosas & filter coffee', priceRange: '' },
    ],
    hotels: [
      { name: 'The Imperial, New Delhi', description: 'Heritage luxury hotel at Janpath with colonial architecture, spa, and fine dining', priceRange: '' },
      { name: 'Zostel Delhi', description: 'Budget hostel in Paharganj near New Delhi station with social lounge', priceRange: '' },
      { name: 'The Lalit New Delhi', description: 'Premium 5-star near Connaught Place with rooftop bar and pool', priceRange: '' },
    ],
    tips: ['Use Delhi Metro — it\'s fast, cheap, and covers all tourist spots', 'Keep small change for auto-rickshaws and street food', 'Best time to visit is Oct–Mar (avoid summer heat)', 'Download the "Delhi Metro Rail" app for navigation'],
    packing: ['Comfortable walking shoes','Light layers (temperature varies)','Power bank','Face mask for pollution days','Camera','Reusable water bottle','Small backpack','Sunscreen'],
    emergency: { police: '100', ambulance: '102', tourismHelpline: '1800-111-363', hospitals: ['AIIMS Delhi: 011-26588500', 'Sir Ganga Ram Hospital: 011-25750000'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
  },
  'jaipur': {
    country: 'India', vibe: 'heritage',
    landmarks: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Nahargarh Fort', 'Jal Mahal'],
    activities: ['Elephant ride at Amber Fort', 'Explore Hawa Mahal at sunrise', 'Shopping in Johari Bazaar', 'Visit Albert Hall Museum', 'Hot air balloon ride over Jaipur', 'Cooking class for Rajasthani cuisine', 'Light & sound show at Amber Fort', 'Sunset at Nahargarh Fort'],
    food: [
      { name: 'Laxmi Misthan Bhandar (LMB)', specialty: 'Iconic dal baati churma & Rajasthani sweets', priceRange: '' },
      { name: 'Tapri Central', specialty: 'Rooftop café with cutting chai & Maggi — youth favorite', priceRange: '' },
      { name: 'Rawat Mishthan Bhandar', specialty: 'Famous pyaaz kachori — best in Jaipur', priceRange: '' },
      { name: '1135 AD at Amber Fort', specialty: 'Royal Rajasthani dining inside the fort', priceRange: '' },
    ],
    hotels: [
      { name: 'Rambagh Palace', description: 'Former royal palace turned luxury hotel with manicured gardens and regal suites', priceRange: '' },
      { name: 'Hotel Pearl Palace', description: 'Top-rated budget hotel with rooftop restaurant and colorful themed rooms', priceRange: '' },
      { name: 'Samode Haveli', description: 'Boutique heritage haveli with courtyard pool and traditional Rajasthani decor', priceRange: '' },
    ],
    tips: ['Combine Amber Fort + Jal Mahal + Nahargarh Fort in one day', 'Bargain hard in Johari Bazaar — gems and textiles can be overpriced', 'Wear comfortable shoes — lots of walking in forts', 'Hire a local guide at Amber Fort for the best stories'],
    packing: ['Comfortable walking shoes','Sunscreen & hat','Light cotton clothes','Camera with good zoom','Scarf/stole for temple visits','Reusable water bottle','Small daypack','Snacks for fort explorations'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-180-6127', hospitals: ['SMS Hospital: 0141-2518205', 'Fortis Escorts Jaipur: 0141-2547000'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'manali': {
    country: 'India', vibe: 'adventure',
    landmarks: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple', 'Old Manali', 'Jogini Waterfall'],
    activities: ['Paragliding at Solang Valley', 'Trek to Jogini Waterfall', 'Visit Hadimba Devi Temple', 'Explore Old Manali cafés', 'River rafting in Beas River', 'Snowboarding at Rohtang Pass', 'Visit Vashisht Hot Springs', 'Camping under the stars in Hamta'],
    food: [
      { name: 'Café 1947', specialty: 'Italian-Himalayan fusion with river views in Old Manali', priceRange: '' },
      { name: 'Johnson\'s Café', specialty: 'Fresh trout, steaks & cozy fireplace ambiance', priceRange: '' },
      { name: 'Drifters\' Café', specialty: 'Backpacker favorite — pancakes, music & good vibes', priceRange: '' },
      { name: 'Chopsticks', specialty: 'Best momos & Tibetan thukpa in town', priceRange: '' },
    ],
    hotels: [
      { name: 'The Himalayan', description: 'Luxury resort with valley views, heated pool, and spa in a cedar forest', priceRange: '' },
      { name: 'Zostel Manali', description: 'Hip hostel in Old Manali with panoramic views, bonfires, and community vibes', priceRange: '' },
      { name: 'Hotel Beas', description: 'Comfortable mid-range stay on Mall Road with river-facing balconies', priceRange: '' },
    ],
    tips: ['Rohtang Pass requires a permit — book online in advance', 'Carry warm layers even in summer — evenings get cold', 'Best time: March–June for adventure, Dec–Feb for snow', 'Old Manali is more relaxed; Mall Road is more commercial'],
    packing: ['Warm jacket & thermals','Waterproof trekking shoes','Power bank','Sunscreen (UV is strong at altitude)','Personal medicine kit','Camera','Beanie & gloves','Backpack rain cover'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '01902-252175', hospitals: ['Lady Willingdon Hospital: 01902-252146', 'Mission Hospital Manali: 01902-253087'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'kerala': {
    country: 'India', vibe: 'nature',
    landmarks: ['Alleppey Backwaters', 'Munnar Tea Gardens', 'Fort Kochi', 'Periyar Wildlife Sanctuary', 'Varkala Cliff'],
    activities: ['Houseboat cruise in Alleppey', 'Tea plantation walk in Munnar', 'Kathakali dance performance', 'Spice garden tour in Thekkady', 'Visit Chinese fishing nets at Fort Kochi', 'Ayurvedic spa treatment', 'Trek in Eravikulam National Park', 'Beach sunset at Varkala Cliff'],
    food: [
      { name: 'Kayees Rahmathulla Café', specialty: 'Legendary Malabar biryani in Mattancherry', priceRange: '' },
      { name: 'Dhe Puttu', specialty: 'Creative puttu variations — modern Kerala cuisine', priceRange: '' },
      { name: 'Fort House Restaurant', specialty: 'Fresh seafood by the waterfront in Fort Kochi', priceRange: '' },
      { name: 'Paragon Restaurant', specialty: 'Iconic prawn curry & fish fry in Calicut style', priceRange: '' },
    ],
    hotels: [
      { name: 'Kumarakom Lake Resort', description: 'Heritage luxury resort on Vembanad Lake with infinity pool and Ayurvedic spa', priceRange: '' },
      { name: 'Old Harbour Hotel', description: 'Charming colonial boutique hotel in Fort Kochi with courtyard pool', priceRange: '' },
      { name: 'Vedanta Wake Up, Kochi', description: 'Clean, affordable stay near Fort Kochi attractions with rooftop lounge', priceRange: '' },
    ],
    tips: ['Book houseboats in advance during peak season (Dec–Feb)', 'Monsoon season (Jun–Aug) offers lush greenery & lower prices', 'Carry mosquito repellent — it\'s tropical', 'Try the local toddy shops for authentic Kerala experience'],
    packing: ['Light cotton clothes','Rain jacket/umbrella','Insect repellent','Comfortable sandals','Swimming gear','Camera','First aid kit','Light sweater for hill stations'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-425-4747', hospitals: ['Amrita Hospital Kochi: 0484-2851234', 'Medical Trust Hospital: 0484-2358001'] },
    budgetSplit: { accommodation: 0.35, food: 0.20, transport: 0.25, activities: 0.20 },
  },

  'mumbai': {
    country: 'India', vibe: 'metropolitan',
    landmarks: ['Gateway of India', 'Marine Drive', 'Chhatrapati Shivaji Terminus', 'Haji Ali Dargah', 'Elephanta Caves', 'Siddhivinayak Temple'],
    activities: ['Walk along Marine Drive at sunset', 'Explore Colaba Causeway markets', 'Ferry ride to Elephanta Caves', 'Street food tour in Mohammad Ali Road', 'Visit Dharavi — Asia\'s largest slum tour', 'Bollywood studio tour in Film City', 'Nightlife in Bandra & Lower Parel', 'Heritage walk through Fort area'],
    food: [
      { name: 'Bademiya (Colaba)', specialty: 'Iconic late-night seekh kebabs & rolls since 1946', priceRange: '' },
      { name: 'Leopold Café', specialty: 'Historic café — burgers, beer & Bombay vibes', priceRange: '' },
      { name: 'Swati Snacks', specialty: 'Upscale Gujarati street food — sev puri & handvo', priceRange: '' },
      { name: 'Britannia & Co.', specialty: 'Legendary Parsi berry pulao — a dying art', priceRange: '' },
      { name: 'Trishna', specialty: 'Butter garlic crab — Bombay\'s finest seafood', priceRange: '' },
    ],
    hotels: [
      { name: 'The Taj Mahal Palace', description: 'Iconic luxury heritage hotel at Gateway of India with sea views and world-class dining', priceRange: '' },
      { name: 'Zostel Mumbai', description: 'Budget hostel in Colaba with dorms, rooftop, and walking distance to Gateway', priceRange: '' },
      { name: 'Trident Nariman Point', description: 'Premium 5-star with Marine Drive views, spa, and rooftop pool', priceRange: '' },
    ],
    tips: ['Use local trains during non-peak hours — it\'s the lifeline of Mumbai', 'Carry an umbrella Jun–Sep (heavy monsoon)', 'Uber/Ola are more reliable than auto-rickshaws in South Mumbai', 'Try vada pav from any street stall — Mumbai\'s iconic snack'],
    packing: ['Comfortable walking shoes', 'Light cotton clothes', 'Umbrella/raincoat', 'Power bank', 'Sunscreen', 'Reusable water bottle', 'Small backpack', 'Hand sanitizer'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-222-111', hospitals: ['Lilavati Hospital: 022-26751000', 'Breach Candy Hospital: 022-23667788'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.20, activities: 0.20 },
  },
  'kolkata': {
    country: 'India', vibe: 'cultural',
    landmarks: ['Victoria Memorial', 'Howrah Bridge', 'Indian Museum', 'Dakshineswar Kali Temple', 'Marble Palace', 'St. Paul\'s Cathedral'],
    activities: ['Visit Victoria Memorial at sunset', 'Ride the iconic Kolkata tram', 'Explore College Street book market', 'Walk across Howrah Bridge at dawn', 'Visit Kumartuli potter\'s quarter', 'Attend a cultural show at Nandan', 'River cruise on Hooghly River', 'Explore Park Street for nightlife & food'],
    food: [
      { name: 'Peter Cat', specialty: 'Legendary chelo kebab on Park Street — since 1975', priceRange: '' },
      { name: 'Flurys', specialty: 'Iconic Swiss confectionery — breakfast & patisserie since 1927', priceRange: '' },
      { name: 'Arsalan', specialty: 'Best Kolkata biryani — mutton biryani is a must', priceRange: '' },
      { name: 'Balaram Mullick & Radharaman Mullick', specialty: 'Legendary sweets — sandesh & rosogolla', priceRange: '' },
      { name: 'Kewpie\'s Kitchen', specialty: 'Authentic Bengali home-style thali in a heritage house', priceRange: '' },
    ],
    hotels: [
      { name: 'The Oberoi Grand', description: 'Colonial-era luxury hotel on Chowringhee Road with heritage charm', priceRange: '' },
      { name: 'Hotel Lytton', description: 'Budget-friendly stay on Sudder Street near Indian Museum', priceRange: '' },
      { name: 'ITC Royal Bengal', description: 'Premium 5-star near Science City with grand Bengali hospitality', priceRange: '' },
    ],
    tips: ['Yellow taxis are iconic but use meter — insist on it', 'Best time to visit: Oct–Mar (Durga Puja in Oct is magical)', 'Try phuchka (Kolkata\'s golgappa) from street vendors', 'College Street has the cheapest books in India'],
    packing: ['Light cotton clothes', 'Comfortable walking shoes', 'Umbrella', 'Mosquito repellent', 'Camera', 'Reusable water bottle', 'Hand fan (summers are humid)', 'Small backpack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-345-5252', hospitals: ['SSKM Hospital: 033-22041101', 'Apollo Gleneagles: 033-23203040'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.15, activities: 0.30 },
  },
  'varanasi': {
    country: 'India', vibe: 'spiritual',
    landmarks: ['Kashi Vishwanath Temple', 'Dashashwamedh Ghat', 'Assi Ghat', 'Sarnath', 'Ramnagar Fort', 'Manikarnika Ghat'],
    activities: ['Sunrise boat ride on the Ganges', 'Attend Ganga Aarti at Dashashwamedh Ghat', 'Explore the narrow lanes of old Varanasi', 'Visit Sarnath — where Buddha gave his first sermon', 'Silk weaving workshop visit', 'Walk along the 84 ghats', 'Visit Bharat Kala Bhavan museum', 'Lassi tasting at Blue Lassi Shop'],
    food: [
      { name: 'Blue Lassi Shop', specialty: 'Iconic thick lassi with fruits & nuts — generations old', priceRange: '' },
      { name: 'Kashi Chaat Bhandar', specialty: 'Famous tamatar chaat & tikki — Varanasi\'s best street food', priceRange: '' },
      { name: 'Pizzeria Vaatika Café', specialty: 'Ghat-view café with Italian & Indian fusion', priceRange: '' },
      { name: 'Baati Chokha', specialty: 'Authentic Banarasi thali with litti chokha', priceRange: '' },
    ],
    hotels: [
      { name: 'BrijRama Palace', description: 'Heritage luxury palace hotel right on Darbhanga Ghat with Ganges views', priceRange: '' },
      { name: 'Zostel Varanasi', description: 'Backpacker-friendly hostel near Assi Ghat with rooftop river views', priceRange: '' },
      { name: 'Hotel Surya', description: 'Comfortable mid-range hotel in Cantonment area with pool and garden', priceRange: '' },
    ],
    tips: ['Hire a local guide for ghat walks — the stories are incredible', 'Remove shoes before entering temples', 'Best time: Oct–Mar (avoid summer heat)', 'Be respectful at Manikarnika Ghat — no photography'],
    packing: ['Modest clothing (shoulders & knees covered)', 'Comfortable walking shoes', 'Sunscreen & hat', 'Hand sanitizer', 'Camera', 'Small flashlight for narrow lanes', 'Reusable water bottle', 'Mosquito repellent'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-180-6127', hospitals: ['BHU Hospital: 0542-2307461', 'Heritage Hospital: 0542-2508888'] },
    budgetSplit: { accommodation: 0.25, food: 0.25, transport: 0.15, activities: 0.35 },
  },
  'agra': {
    country: 'India', vibe: 'heritage',
    landmarks: ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Mehtab Bagh', 'Itimad-ud-Daulah (Baby Taj)', 'Akbar\'s Tomb'],
    activities: ['Sunrise at Taj Mahal — arrive before gates open', 'Explore Agra Fort and its royal chambers', 'Day trip to Fatehpur Sikri ghost city', 'Sunset view of Taj from Mehtab Bagh', 'Visit Itimad-ud-Daulah (Baby Taj)', 'Marble inlay workshop in Sadar Bazaar', 'Boat ride on Yamuna River behind Taj', 'Shopping for marble souvenirs & leather goods'],
    food: [
      { name: 'Peshawri (ITC Mughal)', specialty: 'Award-winning North Indian — dal bukhara & seekh kebabs', priceRange: '' },
      { name: 'Mama Chicken', specialty: 'Locals\' favorite butter chicken & tandoori', priceRange: '' },
      { name: 'Pinch of Spice', specialty: 'Modern Indian dining — paneer tikka & biryani', priceRange: '' },
      { name: 'Chaat Gali (Sadar Bazaar)', specialty: 'Street food lane — bedai with aloo ki sabzi, petha', priceRange: '' },
    ],
    hotels: [
      { name: 'The Oberoi Amarvilas', description: 'Ultra-luxury with unobstructed Taj Mahal views from every room — 600m from the Taj', priceRange: '' },
      { name: 'Hotel Sidhartha', description: 'Budget-friendly near Taj Mahal East Gate with rooftop Taj views', priceRange: '' },
      { name: 'Crystal Sarovar Premiere', description: 'Mid-range comfort on Fatehabad Road with pool and multi-cuisine dining', priceRange: '' },
    ],
    tips: ['Visit Taj Mahal at sunrise — fewer crowds and magical light', 'Taj is closed on Fridays (open only for prayers)', 'Hire an ASI-approved guide at Taj for authentic history', 'Buy Agra\'s famous petha sweets from Panchhi Petha'],
    packing: ['Comfortable walking shoes', 'Sunscreen & hat', 'Camera with extra battery', 'Light cotton clothes', 'Reusable water bottle', 'Small backpack', 'Scarf for temple visits', 'Snacks for Fatehpur Sikri trip'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1363', hospitals: ['SN Medical College: 0562-2260226', 'Pushpanjali Hospital: 0562-4050505'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'udaipur': {
    country: 'India', vibe: 'romantic',
    landmarks: ['City Palace', 'Lake Pichola', 'Jag Mandir Island', 'Sajjangarh Palace (Monsoon Palace)', 'Jagdish Temple', 'Fateh Sagar Lake'],
    activities: ['Boat ride on Lake Pichola at sunset', 'Explore City Palace museum complex', 'Visit Jag Mandir island palace', 'Watch sunset from Sajjangarh Monsoon Palace', 'Walk through the colorful old city lanes', 'Cultural show at Bagore Ki Haveli', 'Cycling around Fateh Sagar Lake', 'Visit Shilpgram crafts village'],
    food: [
      { name: 'Ambrai Restaurant', specialty: 'Lake-view dining — Rajasthani thali with City Palace backdrop', priceRange: '' },
      { name: 'Savage Garden', specialty: 'Rooftop café with continental & Indian fusion — great cocktails', priceRange: '' },
      { name: 'Natraj Dining Hall', specialty: 'Unlimited Rajasthani thali — authentic and affordable', priceRange: '' },
      { name: 'Jheel\'s Ginger Coffee Bar', specialty: 'Lakeside café — masala chai & ginger coffee with a view', priceRange: '' },
    ],
    hotels: [
      { name: 'Taj Lake Palace', description: 'Floating marble palace hotel in the middle of Lake Pichola — pure royalty', priceRange: '' },
      { name: 'Zostel Udaipur', description: 'Rooftop hostel near Gangaur Ghat with lake views and community vibes', priceRange: '' },
      { name: 'Hotel Udai Kothi', description: 'Boutique heritage hotel with rooftop pool overlooking the old city', priceRange: '' },
    ],
    tips: ['Udaipur is called the Venice of the East — spend time by the lakes', 'Best time: Sep–Mar (monsoon makes Sajjangarh magical)', 'Hire a local guide for City Palace — it\'s massive', 'Sunset boat rides get crowded — book early'],
    packing: ['Light cotton clothes', 'Comfortable walking shoes', 'Sunscreen & hat', 'Camera', 'Scarf/stole for temple visits', 'Reusable water bottle', 'Small daypack', 'Swimwear for hotel pools'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-180-6127', hospitals: ['GBH Hospital: 0294-2561444', 'Pacific Medical College: 0294-3056666'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'rishikesh': {
    country: 'India', vibe: 'adventure',
    landmarks: ['Laxman Jhula', 'Ram Jhula', 'Triveni Ghat', 'Beatles Ashram', 'Neelkanth Mahadev Temple', 'Parmarth Niketan'],
    activities: ['White water rafting on the Ganges', 'Bungee jumping at Jumpin Heights', 'Visit the Beatles Ashram (Chaurasi Kutia)', 'Attend Ganga Aarti at Triveni Ghat', 'Yoga class at Parmarth Niketan', 'Cliff jumping at Neer Garh Waterfall', 'Camping & bonfire on Ganges beach', 'Trek to Neelkanth Mahadev Temple'],
    food: [
      { name: 'Chotiwala Restaurant', specialty: 'Iconic mascot restaurant — North Indian thali on the banks of Ganga', priceRange: '' },
      { name: 'Little Buddha Café', specialty: 'Riverside café with Israeli, Italian & Indian food — traveler favorite', priceRange: '' },
      { name: 'Beatles Café', specialty: 'Themed café near the ashram — pancakes, hummus & good music', priceRange: '' },
      { name: 'Freedom Café', specialty: 'Organic, wholesome bowls & smoothies — yoga retreat vibes', priceRange: '' },
    ],
    hotels: [
      { name: 'Aloha on the Ganges', description: 'Luxury resort on Ganges banks with infinity pool, spa, and river-view suites', priceRange: '' },
      { name: 'Zostel Rishikesh', description: 'Riverside hostel near Laxman Jhula with hammocks, bonfires, and rafting packages', priceRange: '' },
      { name: 'Hotel Ganga Kinare', description: 'Mid-range hotel right on the Ganges with private ghat and Ayurvedic spa', priceRange: '' },
    ],
    tips: ['Rishikesh is 100% vegetarian and alcohol-free — respect local rules', 'Best rafting season: Sep–Jun (avoid monsoon Jul–Aug)', 'Book bungee jumping in advance — slots fill fast', 'Carry water shoes for rocky riverbanks'],
    packing: ['Quick-dry clothes', 'Water shoes & trekking shoes', 'Waterproof phone pouch', 'Sunscreen', 'Yoga mat (or rent one)', 'Mosquito repellent', 'Flashlight for camping', 'Reusable water bottle'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0135-2430799', hospitals: ['AIIMS Rishikesh: 0135-2462930', 'Himalayan Hospital: 0135-2431240'] },
    budgetSplit: { accommodation: 0.25, food: 0.20, transport: 0.20, activities: 0.35 },
  },

  'shimla': {
    country: 'India', vibe: 'hill station',
    landmarks: ['The Ridge', 'Mall Road', 'Jakhoo Temple', 'Christ Church', 'Viceregal Lodge', 'Kufri'],
    activities: ['Walk along The Ridge & Mall Road', 'Visit Jakhoo Temple for Hanuman statue & monkey encounters', 'Explore the Viceregal Lodge (Indian Institute of Advanced Study)', 'Toy train ride on Kalka-Shimla Railway (UNESCO)', 'Day trip to Kufri for snow activities', 'Visit Scandal Point & Christ Church', 'Nature walk in Glen Forest', 'Ice skating at Shimla Ice Skating Rink (winter)'],
    food: [
      { name: 'Wake & Bake Café', specialty: 'Cozy café with wood-fired pizza & hot chocolate — traveler favorite', priceRange: '' },
      { name: 'Café Simla Times', specialty: 'Colonial-era themed café — burgers, wraps & masala chai', priceRange: '' },
      { name: 'Baljees Restaurant', specialty: 'Legendary since 1950s — kadhai paneer & mutton curry', priceRange: '' },
      { name: 'Himachali Rasoi', specialty: 'Authentic Himachali dham thali — siddu & madra', priceRange: '' },
    ],
    hotels: [
      { name: 'Wildflower Hall (Oberoi)', description: 'Ultra-luxury mountain resort at 8,250 ft with cedar forests, spa, and heated pool', priceRange: '' },
      { name: 'Hotel Combermere', description: 'Heritage budget stay on Mall Road with colonial charm', priceRange: '' },
      { name: 'Radisson Hotel Shimla', description: 'Premium mid-range with valley views, multi-cuisine dining, and spa', priceRange: '' },
    ],
    tips: ['The Toy Train from Kalka is a must — book in advance', 'Avoid summer weekends — Shimla gets extremely crowded', 'Best time: Mar–Jun for pleasant weather, Dec–Feb for snow', 'Carry warm layers even in summer — evenings are cold'],
    packing: ['Warm jacket & layers', 'Comfortable walking shoes', 'Sunscreen (UV is strong at altitude)', 'Camera', 'Umbrella', 'Power bank', 'Gloves & beanie (winter)', 'Small backpack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0177-2652394', hospitals: ['IGMC Hospital: 0177-2804251', 'Kamla Nehru Hospital: 0177-2808781'] },
    budgetSplit: { accommodation: 0.35, food: 0.20, transport: 0.25, activities: 0.20 },
  },
  'leh': {
    country: 'India', vibe: 'adventure',
    landmarks: ['Pangong Lake', 'Nubra Valley', 'Leh Palace', 'Shanti Stupa', 'Magnetic Hill', 'Khardung La Pass'],
    activities: ['Drive to Pangong Lake (world\'s highest saltwater lake)', 'Ride through Khardung La — one of the highest motorable passes', 'Camp overnight at Pangong Lake or Nubra Valley', 'Visit Thiksey Monastery at sunrise', 'Camel ride on Hunder sand dunes in Nubra Valley', 'Explore Leh Old Town & Palace', 'Rafting on Zanskar River', 'Visit Hemis Monastery & attend festival (Jun-Jul)'],
    food: [
      { name: 'Bon Appetit', specialty: 'Best café in Leh — wood-fired pizza, momos & Ladakhi dishes', priceRange: '' },
      { name: 'Tibetan Kitchen', specialty: 'Authentic thukpa, tingmo & butter tea — cozy and soulful', priceRange: '' },
      { name: 'Lamayuru Restaurant', specialty: 'Ladakhi cuisine — skyu, chhurpe & apricot cake', priceRange: '' },
      { name: 'Chopsticks Noodle Bar', specialty: 'Fresh handmade noodles & dumplings with mountain views', priceRange: '' },
    ],
    hotels: [
      { name: 'The Grand Dragon Ladakh', description: 'Luxury hotel in Leh with heated rooms, restaurant, and stunning mountain views', priceRange: '' },
      { name: 'Zostel Leh', description: 'Vibrant hostel with Stok Kangri views, bonfire nights, and bike rental', priceRange: '' },
      { name: 'Hotel Ladakh Greens', description: 'Mid-range comfort near Leh Market with garden, restaurant, and travel desk', priceRange: '' },
    ],
    tips: ['Acclimatize for 1-2 days before any activity — altitude sickness is real', 'Inner Line Permit required for Pangong, Nubra & Tso Moriri — apply online', 'Best time: Jun–Sep (roads are open)', 'Carry cash — ATMs are unreliable outside Leh'],
    packing: ['Heavy warm jacket & thermals', 'UV sunglasses & high SPF sunscreen', 'Altitude sickness tablets (Diamox)', 'Waterproof trekking boots', 'Power bank (charging options are limited)', 'Reusable water bottle', 'First aid kit', 'Snacks & dry fruits'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '01982-252297', hospitals: ['SNM Hospital Leh: 01982-252014', 'Army Hospital Leh: 01982-252049'] },
    budgetSplit: { accommodation: 0.25, food: 0.20, transport: 0.30, activities: 0.25 },
  },
  'ladakh': {
    country: 'India', vibe: 'adventure',
    landmarks: ['Pangong Lake', 'Nubra Valley', 'Leh Palace', 'Shanti Stupa', 'Magnetic Hill', 'Khardung La Pass'],
    activities: ['Drive to Pangong Lake (world\'s highest saltwater lake)', 'Ride through Khardung La — one of the highest motorable passes', 'Camp overnight at Pangong Lake or Nubra Valley', 'Visit Thiksey Monastery at sunrise', 'Camel ride on Hunder sand dunes in Nubra Valley', 'Explore Leh Old Town & Palace', 'Rafting on Zanskar River', 'Visit Hemis Monastery & attend festival (Jun-Jul)'],
    food: [
      { name: 'Bon Appetit', specialty: 'Best café in Leh — wood-fired pizza, momos & Ladakhi dishes', priceRange: '' },
      { name: 'Tibetan Kitchen', specialty: 'Authentic thukpa, tingmo & butter tea — cozy and soulful', priceRange: '' },
      { name: 'Lamayuru Restaurant', specialty: 'Ladakhi cuisine — skyu, chhurpe & apricot cake', priceRange: '' },
      { name: 'Chopsticks Noodle Bar', specialty: 'Fresh handmade noodles & dumplings with mountain views', priceRange: '' },
    ],
    hotels: [
      { name: 'The Grand Dragon Ladakh', description: 'Luxury hotel in Leh with heated rooms, restaurant, and stunning mountain views', priceRange: '' },
      { name: 'Zostel Leh', description: 'Vibrant hostel with Stok Kangri views, bonfire nights, and bike rental', priceRange: '' },
      { name: 'Hotel Ladakh Greens', description: 'Mid-range comfort near Leh Market with garden, restaurant, and travel desk', priceRange: '' },
    ],
    tips: ['Acclimatize for 1-2 days before any activity — altitude sickness is real', 'Inner Line Permit required for Pangong, Nubra & Tso Moriri — apply online', 'Best time: Jun–Sep (roads are open)', 'Carry cash — ATMs are unreliable outside Leh'],
    packing: ['Heavy warm jacket & thermals', 'UV sunglasses & high SPF sunscreen', 'Altitude sickness tablets (Diamox)', 'Waterproof trekking boots', 'Power bank (charging options are limited)', 'Reusable water bottle', 'First aid kit', 'Snacks & dry fruits'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '01982-252297', hospitals: ['SNM Hospital Leh: 01982-252014', 'Army Hospital Leh: 01982-252049'] },
    budgetSplit: { accommodation: 0.25, food: 0.20, transport: 0.30, activities: 0.25 },
  },
  'amritsar': {
    country: 'India', vibe: 'spiritual',
    landmarks: ['Golden Temple (Harmandir Sahib)', 'Jallianwala Bagh', 'Wagah Border', 'Partition Museum', 'Gobindgarh Fort', 'Durgiana Temple'],
    activities: ['Visit the Golden Temple at sunrise for the spiritual experience of a lifetime', 'Attend the Wagah Border ceremony at sunset', 'Pay respects at Jallianwala Bagh memorial', 'Explore the Partition Museum', 'Free langar (community meal) at Golden Temple — feeds 100,000 daily', 'Shopping in Hall Bazaar for phulkari & juttis', 'Visit Gobindgarh Fort light & sound show', 'Heritage walk through the Walled City'],
    food: [
      { name: 'Bharawan Da Dhaba', specialty: 'Iconic Amritsari kulcha & chole — since 1912', priceRange: '' },
      { name: 'Kesar Da Dhaba', specialty: 'Legendary dal makhani slow-cooked overnight — since 1916', priceRange: '' },
      { name: 'Beera Chicken House', specialty: 'Best butter chicken & tandoori chicken in Amritsar', priceRange: '' },
      { name: 'Ahuja Lassi (near Golden Temple)', specialty: 'Thick creamy lassi with malai — a must after temple visit', priceRange: '' },
      { name: 'Giani Tea Stall', specialty: 'Famous Amritsari chai & jalebis at Lawrence Road', priceRange: '' },
    ],
    hotels: [
      { name: 'Taj Swarna', description: 'Luxury hotel near Golden Temple with traditional Punjabi hospitality and spa', priceRange: '' },
      { name: 'Zostel Amritsar', description: 'Budget hostel in the old city with rooftop Golden Temple views', priceRange: '' },
      { name: 'Hotel CJ International', description: 'Mid-range comfort near railway station with rooftop restaurant', priceRange: '' },
    ],
    tips: ['Visit Golden Temple before 6 AM — serene and uncrowded', 'Wagah Border ceremony requires arriving 2-3 hours early for good seats', 'Cover your head at the Golden Temple — free scarves available', 'Amritsari food is heavy — plan light meals between indulgences'],
    packing: ['Head covering for temple visits', 'Comfortable walking shoes', 'Light cotton clothes', 'Camera', 'Sunscreen & hat', 'Reusable water bottle', 'Small backpack', 'Socks (you\'ll remove shoes at temples)'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0183-2402452', hospitals: ['Guru Nanak Dev Hospital: 0183-2225470', 'Fortis Escorts Amritsar: 0183-5021555'] },
    budgetSplit: { accommodation: 0.25, food: 0.30, transport: 0.20, activities: 0.25 },
  },
  'jodhpur': {
    country: 'India', vibe: 'heritage',
    landmarks: ['Mehrangarh Fort', 'Jaswant Thada', 'Umaid Bhawan Palace', 'Clock Tower & Sardar Market', 'Toorji Ka Jhalra (Stepwell)', 'Mandore Gardens'],
    activities: ['Explore Mehrangarh Fort — one of India\'s most magnificent', 'Zip-lining at Mehrangarh (Flying Fox)', 'Walk through the Blue City lanes', 'Shopping at Sardar Market near Clock Tower', 'Visit Jaswant Thada marble memorial at sunset', 'Tour Umaid Bhawan Palace museum', 'Visit Toorji Ka Jhalra stepwell', 'Desert safari & camping in Thar Desert'],
    food: [
      { name: 'Jhankar Choti Haveli', specialty: 'Rooftop dining with Mehrangarh Fort views — Rajasthani thali', priceRange: '' },
      { name: 'Shri Mishrilal Hotel', specialty: 'Famous makhania lassi & mirchi vada since 1927', priceRange: '' },
      { name: 'Omelette Shop (near Clock Tower)', specialty: 'Legendary street omelettes — a Jodhpur institution', priceRange: '' },
      { name: 'Indique', specialty: 'Fine dining with fort views — modern Rajasthani cuisine', priceRange: '' },
    ],
    hotels: [
      { name: 'Umaid Bhawan Palace (Taj)', description: 'Living royal palace turned hotel — one of the world\'s largest residences', priceRange: '' },
      { name: 'Zostel Jodhpur', description: 'Colorful hostel in the Blue City with fort-view rooftop', priceRange: '' },
      { name: 'Raas Jodhpur', description: 'Boutique luxury hotel at the base of Mehrangarh with stunning fort views', priceRange: '' },
    ],
    tips: ['Explore the Blue City on foot — the narrow lanes are magical', 'Visit Mehrangarh Fort early morning to avoid heat and crowds', 'Best time: Oct–Mar (summers are extremely hot)', 'Hire a local photographer for Blue City shots — they know the best spots'],
    packing: ['Light cotton clothes', 'Sunscreen & hat', 'Comfortable walking shoes', 'Camera', 'Scarf/stole for sun protection', 'Reusable water bottle', 'Sunglasses', 'Small daypack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-180-6127', hospitals: ['MDM Hospital: 0291-2636444', 'Goyal Hospital: 0291-2617418'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'jaisalmer': {
    country: 'India', vibe: 'desert',
    landmarks: ['Jaisalmer Fort (Sonar Quila)', 'Sam Sand Dunes', 'Patwon Ki Haveli', 'Gadisar Lake', 'Bada Bagh', 'Kuldhara Ghost Village'],
    activities: ['Stay inside the living Jaisalmer Fort', 'Desert safari with camel ride at Sam Sand Dunes', 'Overnight camping in Thar Desert under the stars', 'Explore Patwon Ki Haveli\'s intricate carvings', 'Visit the haunted Kuldhara ghost village', 'Sunset at Gadisar Lake', 'Visit Bada Bagh cenotaphs at sunset', 'Dune bashing & quad biking in the desert'],
    food: [
      { name: 'Saffron (Nachna Haveli)', specialty: 'Rooftop dining in a heritage haveli — Rajasthani & Continental', priceRange: '' },
      { name: 'Free Tibet', specialty: 'Backpacker favorite — momos, thukpa & Israeli food', priceRange: '' },
      { name: 'Desert Boy\'s Dhani', specialty: 'Authentic Rajasthani dal baati churma & ker sangri', priceRange: '' },
      { name: 'Dhanraj Bhatia Sweets', specialty: 'Famous Jaisalmer ghotua ladoo — specialty sweet', priceRange: '' },
    ],
    hotels: [
      { name: 'Suryagarh Jaisalmer', description: 'Luxury desert fortress hotel with pool, spa, and royal Rajasthani hospitality', priceRange: '' },
      { name: 'Zostel Jaisalmer', description: 'Fort-view hostel with desert camp packages and rooftop hangout', priceRange: '' },
      { name: 'Hotel Nachana Haveli', description: 'Heritage haveli turned boutique hotel inside the old city', priceRange: '' },
    ],
    tips: ['Book desert camps with reputable operators — avoid touts', 'Stay inside the fort for a unique experience (it\'s a living fort!)', 'Best time: Oct–Mar (summers hit 50°C)', 'Carry a scarf — desert sand can be harsh'],
    packing: ['Light cotton clothes', 'Scarf/bandana for sand protection', 'Sunscreen SPF 50+', 'Comfortable walking shoes', 'Warm jacket (desert nights get cold)', 'Camera with extra memory', 'Flashlight for desert camping', 'Reusable water bottle'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-180-6127', hospitals: ['District Hospital Jaisalmer: 02992-252273', 'Bhagwan Mahaveer Hospital: 02992-250345'] },
    budgetSplit: { accommodation: 0.25, food: 0.20, transport: 0.25, activities: 0.30 },
  },
  'hyderabad': {
    country: 'India', vibe: 'cultural',
    landmarks: ['Charminar', 'Golconda Fort', 'Hussain Sagar Lake', 'Ramoji Film City', 'Salar Jung Museum', 'Birla Mandir'],
    activities: ['Explore Charminar & Laad Bazaar for bangles', 'Sound & light show at Golconda Fort', 'Visit Ramoji Film City — world\'s largest film studio complex', 'Boat ride on Hussain Sagar Lake to Buddha statue', 'Explore Salar Jung Museum\'s incredible collection', 'Street food walk in Old City', 'Visit HITEC City for modern Hyderabad', 'Shopping at Shilparamam crafts village'],
    food: [
      { name: 'Paradise Restaurant', specialty: 'Legendary Hyderabadi biryani — the gold standard since 1953', priceRange: '' },
      { name: 'Shah Ghouse', specialty: 'Midnight biryani & haleem — Old City institution', priceRange: '' },
      { name: 'Bawarchi', specialty: 'Iconic biryani rival to Paradise — loyalists swear by it', priceRange: '' },
      { name: 'Nimrah Café (near Charminar)', specialty: 'Irani chai & Osmania biscuit — perfect Hyderabadi breakfast', priceRange: '' },
      { name: 'Chutneys', specialty: 'Best dosas & South Indian breakfast in the city', priceRange: '' },
    ],
    hotels: [
      { name: 'Taj Falaknuma Palace', description: 'Restored Nizam palace turned ultra-luxury hotel — horse-drawn carriage welcome', priceRange: '' },
      { name: 'Zostel Hyderabad', description: 'Urban hostel near Charminar with rooftop and walking tours', priceRange: '' },
      { name: 'ITC Kohenur', description: 'Premium luxury in HITEC City with Kohinoor-diamond-inspired architecture', priceRange: '' },
    ],
    tips: ['Try biryani at both Paradise AND Bawarchi — pick your side', 'Laad Bazaar near Charminar has the best bangles — bargain hard', 'Visit Golconda Fort early morning to enjoy the acoustics demonstration', 'Hyderabad is famous for pearls — buy from certified stores only'],
    packing: ['Light cotton clothes', 'Comfortable walking shoes', 'Sunscreen & hat', 'Camera', 'Reusable water bottle', 'Small backpack', 'Hand sanitizer', 'Umbrella (for sudden showers)'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-425-4346', hospitals: ['Nizam\'s Hospital (NIMS): 040-23310433', 'Apollo Hospital: 040-23607777'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.20, activities: 0.25 },
  },

  'chennai': {
    country: 'India', vibe: 'cultural',
    landmarks: ['Marina Beach', 'Kapaleeshwarar Temple', 'Fort St. George', 'San Thome Basilica', 'Government Museum', 'Mahabalipuram (day trip)'],
    activities: ['Sunrise walk along Marina Beach — world\'s second longest urban beach', 'Explore Kapaleeshwarar Temple\'s Dravidian architecture', 'Day trip to Mahabalipuram UNESCO shore temples', 'Visit Fort St. George — first British fortress in India', 'Explore the DakshinaChitra heritage village', 'Shopping in T. Nagar for silk sarees', 'Attend a Bharatanatyam dance performance', 'Food walk through Mylapore for filter coffee & dosas'],
    food: [
      { name: 'Saravana Bhavan (original)', specialty: 'The original — legendary dosas, idli & filter coffee since 1981', priceRange: '' },
      { name: 'Murugan Idli Shop', specialty: 'Softest idlis in Chennai with variety of chutneys', priceRange: '' },
      { name: 'Ratna Café', specialty: 'Heritage restaurant — sambar rice & rasam that defines Chennai', priceRange: '' },
      { name: 'Ponnusamy Hotel', specialty: 'Fiery Chettinad chicken & mutton curry — local favorite', priceRange: '' },
      { name: 'Mylapore Street Food', specialty: 'Filter coffee, sundal & bajji from temple-side stalls', priceRange: '' },
    ],
    hotels: [
      { name: 'ITC Grand Chola', description: 'Palatial luxury hotel inspired by Chola dynasty with massive spa and fine dining', priceRange: '' },
      { name: 'Zostel Chennai', description: 'Budget hostel near Marina Beach with AC dorms and social spaces', priceRange: '' },
      { name: 'The Raintree Hotel', description: 'Eco-friendly mid-range near T. Nagar with rooftop pool and restaurant', priceRange: '' },
    ],
    tips: ['Chennai is hot year-round — carry water and sunscreen', 'Best time: Nov–Feb (cooler weather)', 'Use CMRL Metro and MRTS for quick city travel', 'Mahabalipuram day trip is a must — hire a cab or take ECR bus'],
    packing: ['Light cotton clothes', 'Sunscreen SPF 50+', 'Comfortable walking shoes', 'Reusable water bottle', 'Umbrella (for sun & surprise rain)', 'Camera', 'Hand sanitizer', 'Power bank'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '1800-425-4747', hospitals: ['Apollo Hospital Chennai: 044-28293333', 'Stanley Medical College: 044-25281313'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.20, activities: 0.25 },
  },
  'bangalore': {
    country: 'India', vibe: 'modern',
    landmarks: ['Lalbagh Botanical Garden', 'Bangalore Palace', 'Cubbon Park', 'ISKCON Temple', 'Vidhana Soudha', 'Tipu Sultan\'s Palace'],
    activities: ['Stroll through Lalbagh Botanical Garden', 'Explore the vibrant pub scene on Brigade Road & Church Street', 'Visit Bangalore Palace — Tudor-style architecture', 'Shopping & café hopping in Indiranagar & Koramangala', 'Visit Nandi Hills for sunrise (60 km day trip)', 'Explore Cubbon Park & State Museum', 'Try craft beer at Toit or Arbor Brewing', 'Visit Bannerghatta Biological Park'],
    food: [
      { name: 'MTR (Mavalli Tiffin Rooms)', specialty: 'Legendary since 1924 — rava idli (invented here!) & filter coffee', priceRange: '' },
      { name: 'Vidyarthi Bhavan', specialty: 'Iconic crispy masala dosa in Basavanagudi — since 1943', priceRange: '' },
      { name: 'Toit Brewpub', specialty: 'Bangalore\'s most famous craft brewery — Belgian Wit & bar bites', priceRange: '' },
      { name: 'Nagarjuna', specialty: 'Andhra-style meals — biryani & fiery gunpowder chicken', priceRange: '' },
      { name: 'Corner House Ice Cream', specialty: 'Death by Chocolate — Bangalore\'s beloved dessert institution', priceRange: '' },
    ],
    hotels: [
      { name: 'The Leela Palace Bangalore', description: 'Opulent luxury on Old Airport Road with stunning Art Deco interiors', priceRange: '' },
      { name: 'Zostel Bangalore', description: 'Social hostel in Indiranagar with café, events, and pub crawl access', priceRange: '' },
      { name: 'Taj MG Road', description: 'Premium stay in the city center with rooftop pool and skyline views', priceRange: '' },
    ],
    tips: ['Bangalore traffic is notorious — use Metro wherever possible', 'Weather is pleasant year-round (Garden City!)', 'Indiranagar 12th Main & Koramangala 5th Block are foodie paradises', 'Book Nandi Hills trip on weekdays to avoid crowds'],
    packing: ['Light layers (evenings can be cool)', 'Comfortable walking shoes', 'Umbrella', 'Power bank', 'Camera', 'Reusable water bottle', 'Casual evening wear for pubs', 'Small backpack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '080-22352828', hospitals: ['Manipal Hospital: 080-25024444', 'St. John\'s Medical College: 080-22065000'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
  },
  'bengaluru': {
    country: 'India', vibe: 'modern',
    landmarks: ['Lalbagh Botanical Garden', 'Bangalore Palace', 'Cubbon Park', 'ISKCON Temple', 'Vidhana Soudha', 'Tipu Sultan\'s Palace'],
    activities: ['Stroll through Lalbagh Botanical Garden', 'Explore the vibrant pub scene on Brigade Road & Church Street', 'Visit Bangalore Palace — Tudor-style architecture', 'Shopping & café hopping in Indiranagar & Koramangala', 'Visit Nandi Hills for sunrise (60 km day trip)', 'Explore Cubbon Park & State Museum', 'Try craft beer at Toit or Arbor Brewing', 'Visit Bannerghatta Biological Park'],
    food: [
      { name: 'MTR (Mavalli Tiffin Rooms)', specialty: 'Legendary since 1924 — rava idli (invented here!) & filter coffee', priceRange: '' },
      { name: 'Vidyarthi Bhavan', specialty: 'Iconic crispy masala dosa in Basavanagudi — since 1943', priceRange: '' },
      { name: 'Toit Brewpub', specialty: 'Bangalore\'s most famous craft brewery — Belgian Wit & bar bites', priceRange: '' },
      { name: 'Nagarjuna', specialty: 'Andhra-style meals — biryani & fiery gunpowder chicken', priceRange: '' },
      { name: 'Corner House Ice Cream', specialty: 'Death by Chocolate — Bangalore\'s beloved dessert institution', priceRange: '' },
    ],
    hotels: [
      { name: 'The Leela Palace Bangalore', description: 'Opulent luxury on Old Airport Road with stunning Art Deco interiors', priceRange: '' },
      { name: 'Zostel Bangalore', description: 'Social hostel in Indiranagar with café, events, and pub crawl access', priceRange: '' },
      { name: 'Taj MG Road', description: 'Premium stay in the city center with rooftop pool and skyline views', priceRange: '' },
    ],
    tips: ['Bangalore traffic is notorious — use Metro wherever possible', 'Weather is pleasant year-round (Garden City!)', 'Indiranagar 12th Main & Koramangala 5th Block are foodie paradises', 'Book Nandi Hills trip on weekdays to avoid crowds'],
    packing: ['Light layers (evenings can be cool)', 'Comfortable walking shoes', 'Umbrella', 'Power bank', 'Camera', 'Reusable water bottle', 'Casual evening wear for pubs', 'Small backpack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '080-22352828', hospitals: ['Manipal Hospital: 080-25024444', 'St. John\'s Medical College: 080-22065000'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
  },
  'mysore': {
    country: 'India', vibe: 'heritage',
    landmarks: ['Mysore Palace', 'Chamundi Hill', 'Brindavan Gardens', 'St. Philomena\'s Church', 'Mysore Zoo', 'Jaganmohan Palace'],
    activities: ['Visit Mysore Palace — India\'s most visited monument', 'See the palace illumination (Sun evenings & festivals)', 'Drive up Chamundi Hill for temple & city views', 'Visit Brindavan Gardens musical fountain show', 'Explore Devaraja Market for flowers, spices & sandalwood', 'Visit Mysore Zoo — one of India\'s oldest', 'Yoga class at Mysore\'s famous Ashtanga yoga shalas', 'Day trip to Srirangapatna island fortress'],
    food: [
      { name: 'Vinayaka Mylari', specialty: 'The ONLY thing on the menu — legendary butter dosa — since 1960', priceRange: '' },
      { name: 'Hotel RRR', specialty: 'Famous Mysore-style meals — bisibele bath & non-veg thali', priceRange: '' },
      { name: 'Oyster Bay', specialty: 'Fine dining at Radisson Blu — continental meets South Indian', priceRange: '' },
      { name: 'Guru Sweet Mart', specialty: 'Authentic Mysore Pak — invented here — the real deal', priceRange: '' },
    ],
    hotels: [
      { name: 'Radisson Blu Plaza Mysore', description: 'Premium hotel near the palace with rooftop pool and spa', priceRange: '' },
      { name: 'Zostel Mysore', description: 'Colorful hostel with palace-view rooftop and heritage walk tours', priceRange: '' },
      { name: 'The Windflower Resort & Spa', description: 'Luxury nature resort on the outskirts with infinity pool and Ayurvedic spa', priceRange: '' },
    ],
    tips: ['Visit Mysore during Dasara festival (Oct) for spectacular celebrations', 'Palace illumination on Sunday evenings is magical — don\'t miss it', 'Mysore Pak from Guru Sweet Mart is the authentic original', 'Devaraja Market is best visited early morning'],
    packing: ['Light cotton clothes', 'Comfortable walking shoes', 'Camera', 'Sunscreen & hat', 'Reusable water bottle', 'Small backpack', 'Light jacket (evenings are cool)', 'Mosquito repellent'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0821-2422096', hospitals: ['JSS Hospital: 0821-2548400', 'Columbia Asia Hospital: 0821-3989999'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'mysuru': {
    country: 'India', vibe: 'heritage',
    landmarks: ['Mysore Palace', 'Chamundi Hill', 'Brindavan Gardens', 'St. Philomena\'s Church', 'Mysore Zoo', 'Jaganmohan Palace'],
    activities: ['Visit Mysore Palace — India\'s most visited monument', 'See the palace illumination (Sun evenings & festivals)', 'Drive up Chamundi Hill for temple & city views', 'Visit Brindavan Gardens musical fountain show', 'Explore Devaraja Market for flowers, spices & sandalwood', 'Visit Mysore Zoo — one of India\'s oldest', 'Yoga class at Mysore\'s famous Ashtanga yoga shalas', 'Day trip to Srirangapatna island fortress'],
    food: [
      { name: 'Vinayaka Mylari', specialty: 'The ONLY thing on the menu — legendary butter dosa — since 1960', priceRange: '' },
      { name: 'Hotel RRR', specialty: 'Famous Mysore-style meals — bisibele bath & non-veg thali', priceRange: '' },
      { name: 'Oyster Bay', specialty: 'Fine dining at Radisson Blu — continental meets South Indian', priceRange: '' },
      { name: 'Guru Sweet Mart', specialty: 'Authentic Mysore Pak — invented here — the real deal', priceRange: '' },
    ],
    hotels: [
      { name: 'Radisson Blu Plaza Mysore', description: 'Premium hotel near the palace with rooftop pool and spa', priceRange: '' },
      { name: 'Zostel Mysore', description: 'Colorful hostel with palace-view rooftop and heritage walk tours', priceRange: '' },
      { name: 'The Windflower Resort & Spa', description: 'Luxury nature resort on the outskirts with infinity pool and Ayurvedic spa', priceRange: '' },
    ],
    tips: ['Visit Mysore during Dasara festival (Oct) for spectacular celebrations', 'Palace illumination on Sunday evenings is magical — don\'t miss it', 'Mysore Pak from Guru Sweet Mart is the authentic original', 'Devaraja Market is best visited early morning'],
    packing: ['Light cotton clothes', 'Comfortable walking shoes', 'Camera', 'Sunscreen & hat', 'Reusable water bottle', 'Small backpack', 'Light jacket (evenings are cool)', 'Mosquito repellent'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0821-2422096', hospitals: ['JSS Hospital: 0821-2548400', 'Columbia Asia Hospital: 0821-3989999'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'pondicherry': {
    country: 'India', vibe: 'coastal',
    landmarks: ['Promenade Beach', 'Auroville', 'French Quarter (White Town)', 'Basilica of the Sacred Heart', 'Paradise Beach', 'Sri Aurobindo Ashram'],
    activities: ['Walk through the French Quarter — pastel colonial architecture', 'Visit Auroville Matrimandir (book in advance)', 'Sunrise at Promenade Beach', 'Scuba diving & snorkeling at Paradise Beach', 'Explore Sri Aurobindo Ashram', 'Rent a cycle and explore White Town', 'Boat ride to Paradise Beach', 'Visit Serenity Beach for surfing'],
    food: [
      { name: 'Café des Arts', specialty: 'Charming French café — crêpes, quiche & filter coffee in White Town', priceRange: '' },
      { name: 'Villa Shanti', specialty: 'Fine dining in a heritage villa — French-Tamil fusion cuisine', priceRange: '' },
      { name: 'Baker Street', specialty: 'Best croissants & baguettes outside France — French bakery charm', priceRange: '' },
      { name: 'Surguru', specialty: 'Legendary South Indian breakfast — crispy dosas & chutneys', priceRange: '' },
    ],
    hotels: [
      { name: 'Palais de Mahé', description: 'Boutique luxury in the French Quarter with rooftop pool and colonial elegance', priceRange: '' },
      { name: 'Zostel Pondicherry', description: 'Beach-side hostel with rooftop hangout and cycling tours', priceRange: '' },
      { name: 'La Villa', description: 'Heritage French-style boutique hotel in White Town with courtyard', priceRange: '' },
    ],
    tips: ['Rent a bicycle — Pondicherry is flat and cycle-friendly', 'Auroville requires advance booking for Matrimandir visits', 'French Quarter is best explored on foot early morning', 'Pondicherry is also called Puducherry — locals use both names'],
    packing: ['Light cotton clothes', 'Swimwear', 'Sunscreen SPF 50+', 'Comfortable walking shoes', 'Camera', 'Cycling-friendly clothes', 'Reusable water bottle', 'Light scarf for ashram visits'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0413-2339497', hospitals: ['JIPMER Hospital: 0413-2272380', 'Pondicherry Institute of Medical Sciences: 0413-2656271'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.15, activities: 0.30 },
  },
  'puducherry': {
    country: 'India', vibe: 'coastal',
    landmarks: ['Promenade Beach', 'Auroville', 'French Quarter (White Town)', 'Basilica of the Sacred Heart', 'Paradise Beach', 'Sri Aurobindo Ashram'],
    activities: ['Walk through the French Quarter — pastel colonial architecture', 'Visit Auroville Matrimandir (book in advance)', 'Sunrise at Promenade Beach', 'Scuba diving & snorkeling at Paradise Beach', 'Explore Sri Aurobindo Ashram', 'Rent a cycle and explore White Town', 'Boat ride to Paradise Beach', 'Visit Serenity Beach for surfing'],
    food: [
      { name: 'Café des Arts', specialty: 'Charming French café — crêpes, quiche & filter coffee in White Town', priceRange: '' },
      { name: 'Villa Shanti', specialty: 'Fine dining in a heritage villa — French-Tamil fusion cuisine', priceRange: '' },
      { name: 'Baker Street', specialty: 'Best croissants & baguettes outside France — French bakery charm', priceRange: '' },
      { name: 'Surguru', specialty: 'Legendary South Indian breakfast — crispy dosas & chutneys', priceRange: '' },
    ],
    hotels: [
      { name: 'Palais de Mahé', description: 'Boutique luxury in the French Quarter with rooftop pool and colonial elegance', priceRange: '' },
      { name: 'Zostel Pondicherry', description: 'Beach-side hostel with rooftop hangout and cycling tours', priceRange: '' },
      { name: 'La Villa', description: 'Heritage French-style boutique hotel in White Town with courtyard', priceRange: '' },
    ],
    tips: ['Rent a bicycle — Pondicherry is flat and cycle-friendly', 'Auroville requires advance booking for Matrimandir visits', 'French Quarter is best explored on foot early morning', 'Pondicherry is also called Puducherry — locals use both names'],
    packing: ['Light cotton clothes', 'Swimwear', 'Sunscreen SPF 50+', 'Comfortable walking shoes', 'Camera', 'Cycling-friendly clothes', 'Reusable water bottle', 'Light scarf for ashram visits'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0413-2339497', hospitals: ['JIPMER Hospital: 0413-2272380', 'Pondicherry Institute of Medical Sciences: 0413-2656271'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.15, activities: 0.30 },
  },
  'ooty': {
    country: 'India', vibe: 'hill station',
    landmarks: ['Ooty Lake', 'Botanical Garden', 'Doddabetta Peak', 'Rose Garden', 'Nilgiri Mountain Railway', 'Pykara Lake & Falls'],
    activities: ['Ride the Nilgiri Mountain Railway (UNESCO Heritage) — Mettupalayam to Ooty', 'Boating on Ooty Lake', 'Visit the Government Botanical Garden', 'Trek to Doddabetta Peak — highest point in Nilgiris', 'Visit Rose Garden — 20,000+ varieties', 'Day trip to Pykara Lake & waterfall', 'Tea factory visit & tasting', 'Visit Avalanche Lake for fishing & trekking'],
    food: [
      { name: 'Adyar Ananda Bhavan', specialty: 'South Indian breakfast chain — hot idlis & crispy vadas', priceRange: '' },
      { name: 'Earl\'s Secret', specialty: 'Colonial-themed fine dining — Continental & Indian in heritage setting', priceRange: '' },
      { name: 'Sidewalk Café', specialty: 'Cozy café with baked goods, hot chocolate & mountain views', priceRange: '' },
      { name: 'King Star Confectionery', specialty: 'Famous Ooty chocolates — handmade since decades', priceRange: '' },
    ],
    hotels: [
      { name: 'Savoy Hotel (ITC)', description: 'Colonial-era luxury — Agatha Christie stayed here — set in 4 acres of gardens', priceRange: '' },
      { name: 'Hotel Lakeview', description: 'Budget-friendly with Ooty Lake views and garden — family friendly', priceRange: '' },
      { name: 'Sterling Ooty Elk Hill', description: 'Mid-range resort with valley views, bonfire area, and children\'s activities', priceRange: '' },
    ],
    tips: ['The toy train from Mettupalayam is magical — book well in advance', 'Buy Ooty\'s famous homemade chocolates from local shops', 'Best time: Mar–Jun & Sep–Nov (monsoon makes roads tricky)', 'Carry warm clothes — Ooty can be surprisingly cold'],
    packing: ['Warm jacket & sweaters', 'Comfortable trekking shoes', 'Rain jacket/umbrella', 'Camera', 'Sunscreen', 'Reusable water bottle', 'Snacks for treks', 'Power bank'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0423-2444369', hospitals: ['Government Hospital Ooty: 0423-2443232', 'Lawley Hospital: 0423-2442212'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'coorg': {
    country: 'India', vibe: 'nature',
    landmarks: ['Abbey Falls', 'Raja\'s Seat', 'Talakaveri (Cauvery origin)', 'Dubare Elephant Camp', 'Namdroling Monastery (Golden Temple)', 'Mandalpatti Peak'],
    activities: ['Trek to Mandalpatti Peak for misty mountain views', 'Visit Abbey Falls through a coffee plantation trail', 'Elephant interaction at Dubare Elephant Camp', 'Explore the Golden Temple at Bylakuppe', 'Coffee plantation tour & tasting', 'Sunrise meditation at Raja\'s Seat', 'Visit Talakaveri — source of River Cauvery', 'River rafting at Barapole River'],
    food: [
      { name: 'Raintree Restaurant (Tamara Coorg)', specialty: 'Fine dining with valley views — Kodava pork curry & coffee-infused dishes', priceRange: '' },
      { name: 'Coorg Cuisine (Madikeri)', specialty: 'Authentic Kodava meals — pandi curry (pork) & akki rotti', priceRange: '' },
      { name: 'Tiger Tiger', specialty: 'Multi-cuisine restaurant — Coorg-style non-veg & continental', priceRange: '' },
      { name: 'Big Cup Café', specialty: 'Coorg\'s chicest café — estate coffee & waffles', priceRange: '' },
    ],
    hotels: [
      { name: 'Tamara Coorg', description: 'Ultra-luxury rainforest resort with infinity pool, spa, and coffee trails', priceRange: '' },
      { name: 'Zostel Coorg', description: 'Budget hostel in Madikeri with bonfire, treks, and coffee plantation visits', priceRange: '' },
      { name: 'Amanvana Resort & Spa', description: 'Riverside luxury eco-resort with private jacuzzi villas and nature walks', priceRange: '' },
    ],
    tips: ['Coorg is called the Scotland of India — expect misty mornings', 'Best time: Oct–Mar (monsoon is beautiful but roads can be tough)', 'Try local Kodava cuisine — it\'s unique to this region', 'Carry cash — card acceptance is limited in smaller areas'],
    packing: ['Warm layers (evenings are cold)', 'Waterproof trekking shoes', 'Rain jacket', 'Mosquito repellent', 'Camera', 'Reusable water bottle', 'Binoculars for bird watching', 'Small backpack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '08272-228580', hospitals: ['District Hospital Madikeri: 08272-228362', 'Ganga Hospital Kodagu: 08272-220024'] },
    budgetSplit: { accommodation: 0.35, food: 0.20, transport: 0.20, activities: 0.25 },
  },

  'darjeeling': {
    country: 'India', vibe: 'hill station',
    landmarks: ['Tiger Hill', 'Batasia Loop', 'Darjeeling Himalayan Railway', 'Peace Pagoda', 'Padmaja Naidu Zoo', 'Tea Gardens'],
    activities: ['Sunrise at Tiger Hill for Kanchenjunga views', 'Ride the Darjeeling Himalayan Railway (Toy Train — UNESCO)', 'Visit a tea estate for plucking & tasting experience', 'Explore the Batasia Loop war memorial', 'Visit Padmaja Naidu Himalayan Zoological Park (red pandas!)', 'Walk through the bustling Chowrasta Mall', 'Visit Peace Pagoda for panoramic views', 'Day trip to Sandakphu for Everest views'],
    food: [
      { name: 'Glenary\'s', specialty: 'Iconic bakery & restaurant since 1935 — pastries, coffee & continental', priceRange: '' },
      { name: 'Keventers', specialty: 'Historic viewpoint café — hot chocolate & snacks with valley views', priceRange: '' },
      { name: 'Kunga Restaurant', specialty: 'Best momos & thukpa in Darjeeling — Tibetan flavors', priceRange: '' },
      { name: 'Sonam\'s Kitchen', specialty: 'Cozy home-style café — pancakes, Tibetan bread & ginger tea', priceRange: '' },
    ],
    hotels: [
      { name: 'Mayfair Darjeeling', description: 'Colonial luxury with Kanchenjunga views, spa, and heritage gardens', priceRange: '' },
      { name: 'Zostel Darjeeling', description: 'Mountain hostel with panoramic views, bonfire, and tea garden walks', priceRange: '' },
      { name: 'Hotel Sinclairs', description: 'Mid-range comfort near Mall Road with restaurant and travel desk', priceRange: '' },
    ],
    tips: ['Tiger Hill sunrise requires 4 AM departure — book jeep previous evening', 'Buy Darjeeling tea directly from estates — much cheaper than shops', 'Best time: Mar–May & Sep–Nov (monsoon causes landslides)', 'The Toy Train is the highlight — book well in advance'],
    packing: ['Warm jacket & thermals', 'Comfortable walking shoes', 'Sunscreen', 'Camera with zoom lens', 'Rain jacket', 'Power bank', 'Reusable water bottle', 'Gloves & beanie'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0354-2254102', hospitals: ['Darjeeling District Hospital: 0354-2254217', 'Planters Hospital: 0354-2254203'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'gangtok': {
    country: 'India', vibe: 'adventure',
    landmarks: ['Tsomgo Lake', 'Nathula Pass', 'Rumtek Monastery', 'MG Marg', 'Hanuman Tok', 'Tashi Viewpoint'],
    activities: ['Drive to Tsomgo Lake (glacial lake at 12,310 ft)', 'Visit Nathula Pass — India-China border (permit required)', 'Explore Rumtek Monastery — seat of Kagyupa order', 'Walk along MG Marg pedestrian street', 'Ropeway ride for panoramic Gangtok views', 'Visit Enchey Monastery', 'Day trip to Namchi for giant Buddha statue', 'Try river rafting on Teesta River'],
    food: [
      { name: 'The Coffee Shop (MG Marg)', specialty: 'Cozy café with momos, thukpa & espresso — Gangtok\'s social hub', priceRange: '' },
      { name: 'Taste of Tibet', specialty: 'Authentic Tibetan cuisine — shabalay, tingmo & butter tea', priceRange: '' },
      { name: 'Roll House', specialty: 'Famous rolls & fast food — local favorite on MG Marg', priceRange: '' },
      { name: 'Dragon Wok', specialty: 'Chinese & Sikkimese fusion — wok-tossed noodles & dumplings', priceRange: '' },
    ],
    hotels: [
      { name: 'Mayfair Spa Resort & Casino', description: 'Luxury resort with spa, casino, and Kanchenjunga views', priceRange: '' },
      { name: 'Zostel Gangtok', description: 'Mountain hostel near MG Marg with valley views and trek packages', priceRange: '' },
      { name: 'Hotel Denzong Regency', description: 'Mid-range hotel with valley views, restaurant, and travel assistance', priceRange: '' },
    ],
    tips: ['Apply for Nathula Pass permit 2 days in advance through registered agent', 'Sikkim requires an Inner Line Permit for Indian tourists (free at borders)', 'Best time: Mar–Jun & Sep–Dec (monsoon makes roads dangerous)', 'MG Marg is a no-smoking, no-littering zone — keep it clean'],
    packing: ['Heavy warm jacket & thermals', 'Waterproof trekking shoes', 'Sunscreen SPF 50+', 'Camera', 'Altitude sickness tablets', 'Power bank', 'Reusable water bottle', 'Gloves & beanie'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '03592-221634', hospitals: ['STNM Hospital: 03592-222059', 'Central Referral Hospital Gangtok: 03592-270620'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.30, activities: 0.20 },
  },
  'shillong': {
    country: 'India', vibe: 'nature',
    landmarks: ['Umiam Lake', 'Elephant Falls', 'Shillong Peak', 'Don Bosco Museum', 'Ward\'s Lake', 'Living Root Bridges (Cherrapunji day trip)'],
    activities: ['Visit Umiam Lake for kayaking & photography', 'Day trip to Cherrapunji — Living Root Bridges & wettest place on Earth', 'Explore Elephant Falls', 'Visit Don Bosco Museum — 7 stories of Northeast culture', 'Trek to Shillong Peak for panoramic views', 'Explore Police Bazaar for shopping', 'Visit Mawlynnong — Asia\'s cleanest village', 'Attend a live music show — Shillong is the Rock Capital of India'],
    food: [
      { name: 'City Hut Dhaba', specialty: 'Best Khasi food — jadoh (pork rice), doh khlieh & tungrymbai', priceRange: '' },
      { name: 'Café Shillong', specialty: 'Indie café with live music, coffee & sandwiches — artsy vibes', priceRange: '' },
      { name: 'Dylan\'s Café', specialty: 'Bob Dylan-themed café — music, burgers & great ambiance', priceRange: '' },
      { name: 'Lamee Restaurant', specialty: 'Chinese & Khasi fusion — pork ribs & bamboo shoot dishes', priceRange: '' },
    ],
    hotels: [
      { name: 'Ri Kynjai Resort', description: 'Luxury lakeside resort on Umiam Lake with Khasi-inspired cottages and spa', priceRange: '' },
      { name: 'Zostel Shillong', description: 'Lively hostel near Police Bazaar with music nights and trekking trips', priceRange: '' },
      { name: 'Hotel Polo Towers', description: 'Central mid-range hotel with restaurant and city views', priceRange: '' },
    ],
    tips: ['Shillong is the Rock Capital of India — catch live music at local cafés', 'Cherrapunji/Sohra day trip is a must — start early', 'Best time: Sep–Nov (post-monsoon greenery) & Mar–Jun', 'Carry rain gear — Shillong gets rain even outside monsoon'],
    packing: ['Rain jacket & umbrella', 'Waterproof trekking shoes', 'Warm layers', 'Camera', 'Power bank', 'Reusable water bottle', 'Small daypack', 'Mosquito repellent'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0364-2226054', hospitals: ['Civil Hospital Shillong: 0364-2224115', 'Nazareth Hospital: 0364-2224152'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'srinagar': {
    country: 'India', vibe: 'scenic',
    landmarks: ['Dal Lake', 'Mughal Gardens (Nishat & Shalimar)', 'Shankaracharya Temple', 'Hazratbal Shrine', 'Pari Mahal', 'Old City Jamia Masjid'],
    activities: ['Stay in a houseboat on Dal Lake — iconic Kashmir experience', 'Shikara ride on Dal Lake at sunset', 'Visit Mughal Gardens — Nishat Bagh & Shalimar Bagh', 'Explore the floating market on Dal Lake', 'Visit Shankaracharya Temple for city views', 'Shopping in Lal Chowk for pashmina shawls', 'Day trip to Pahalgam or Gulmarg', 'Walk through the old city & visit Jamia Masjid'],
    food: [
      { name: 'Ahdoos', specialty: 'Iconic Kashmiri wazwan — rogan josh, gushtaba & dum aloo since 1918', priceRange: '' },
      { name: 'Mughal Darbar', specialty: 'Famous for seekh kebabs & Kashmiri pulao — local favorite', priceRange: '' },
      { name: 'Shamyana', specialty: 'Houseboat-style dining — Kashmiri thali & kahwa', priceRange: '' },
      { name: 'Chai Jaai', specialty: 'Trendy café — noon chai, bagels & views of Dal Lake', priceRange: '' },
    ],
    hotels: [
      { name: 'The Lalit Grand Palace', description: 'Former Maharaja palace turned luxury hotel overlooking Dal Lake with regal gardens', priceRange: '' },
      { name: 'Young Bombay Houseboat', description: 'Budget houseboat stay on Dal Lake with home-cooked Kashmiri meals', priceRange: '' },
      { name: 'Vivanta Dal View', description: 'Premium Taj property with panoramic Dal Lake views and modern comforts', priceRange: '' },
    ],
    tips: ['Houseboat stay is a must — negotiate prices before booking', 'Buy authentic pashmina — check for GI tag certification', 'Best time: Mar–Oct (spring tulips in Apr, summer in Jun–Aug)', 'Always bargain at floating market — prices start very high'],
    packing: ['Warm layers & jacket', 'Comfortable walking shoes', 'Camera', 'Sunscreen & sunglasses', 'Reusable water bottle', 'Power bank', 'Phiran (local robe — buy there!)', 'Small daypack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0194-2452690', hospitals: ['SKIMS Hospital: 0194-2401013', 'Shri Maharaja Hari Singh Hospital: 0194-2475775'] },
    budgetSplit: { accommodation: 0.35, food: 0.20, transport: 0.20, activities: 0.25 },
  },
  'nainital': {
    country: 'India', vibe: 'hill station',
    landmarks: ['Naini Lake', 'Naina Devi Temple', 'Snow View Point', 'Tiffin Top', 'Mall Road', 'Eco Cave Gardens'],
    activities: ['Boating on Naini Lake with mountain reflections', 'Cable car ride to Snow View Point for Himalayan panorama', 'Trek to Tiffin Top (Dorothy\'s Seat)', 'Visit Eco Cave Gardens', 'Walk along Mall Road for shopping & snacks', 'Visit Naina Devi Temple', 'Horse riding at Flats area', 'Day trip to Bhimtal & Sattal lakes'],
    food: [
      { name: 'Machan Restaurant', specialty: 'Tree-house style dining — dal makhani & garlic naan with lake views', priceRange: '' },
      { name: 'Sakley\'s Restaurant', specialty: 'Best pastries & continental — banana pie is legendary', priceRange: '' },
      { name: 'Sonam Chowmein Corner', specialty: 'Street-side chowmein — Nainital\'s most famous street food', priceRange: '' },
      { name: 'Embassy Restaurant', specialty: 'Multi-cuisine family restaurant on Mall Road — reliable & cozy', priceRange: '' },
    ],
    hotels: [
      { name: 'The Naini Retreat (Taj)', description: 'Heritage luxury retreat above Naini Lake with colonial charm and spa', priceRange: '' },
      { name: 'Zostel Nainital', description: 'Lakeside hostel with bonfire, treks, and community events', priceRange: '' },
      { name: 'Hotel Manu Maharani', description: 'Mid-range comfort overlooking Naini Lake with restaurant and garden', priceRange: '' },
    ],
    tips: ['Boat on Naini Lake early morning for mirror-like reflections', 'Mall Road gets very crowded on weekends — visit weekdays if possible', 'Best time: Mar–Jun & Sep–Nov (winter is cold but magical)', 'The cable car to Snow View is best on a clear day — check weather first'],
    packing: ['Warm jacket & sweaters', 'Comfortable walking shoes', 'Rain jacket', 'Camera', 'Sunscreen', 'Power bank', 'Reusable water bottle', 'Binoculars for mountain views'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '05942-236436', hospitals: ['B.D. Pandey Hospital: 05942-235012', 'Sushila Tiwari Hospital (Haldwani): 05946-225012'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'mussoorie': {
    country: 'India', vibe: 'hill station',
    landmarks: ['Kempty Falls', 'Gun Hill', 'Company Garden', 'Lal Tibba', 'Camel\'s Back Road', 'Cloud\'s End'],
    activities: ['Walk along Camel\'s Back Road for sunrise views', 'Cable car ride to Gun Hill for panoramic views', 'Visit Kempty Falls for waterfall fun', 'Trek to Cloud\'s End — the edge of Mussoorie', 'Explore Landour — Ruskin Bond\'s quiet neighborhood', 'Visit Company Garden & boating', 'Shopping on Mall Road', 'Sunset from Lal Tibba — highest point in Mussoorie'],
    food: [
      { name: 'Char Dukan (Landour)', specialty: 'Ruskin Bond\'s hangout — Maggi, omelettes & chai with mountain air', priceRange: '' },
      { name: 'Café Ivy (Landour)', specialty: 'Artisan café — sourdough, salads & organic coffee in a quiet garden', priceRange: '' },
      { name: 'Lovely Omelette Centre', specialty: 'Iconic Mall Road omelettes — 100+ varieties since decades', priceRange: '' },
      { name: 'Kalsang Friends Corner', specialty: 'Best momos in Mussoorie — Tibetan comfort food', priceRange: '' },
    ],
    hotels: [
      { name: 'JW Marriott Mussoorie', description: 'Luxury hilltop resort with valley views, spa, and indoor heated pool', priceRange: '' },
      { name: 'Zostel Mussoorie', description: 'Hillside hostel with valley views, bonfire, and Landour walks', priceRange: '' },
      { name: 'Hotel Padmini Nivas', description: 'Heritage mid-range hotel on Mall Road with restaurant and garden', priceRange: '' },
    ],
    tips: ['Landour is quieter and more charming than Mussoorie main — explore it', 'Visit Char Dukan early — it gets crowded as Ruskin Bond\'s spot', 'Best time: Mar–Jun & Sep–Nov (monsoon has landslide risk)', 'Kempty Falls is beautiful but very crowded on weekends'],
    packing: ['Warm jacket & layers', 'Comfortable walking shoes', 'Rain jacket', 'Camera', 'Sunscreen', 'Power bank', 'Reusable water bottle', 'Small backpack'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '0135-2632863', hospitals: ['Landour Community Hospital: 0135-2632058', 'Mussoorie Government Hospital: 0135-2632644'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },

  'andaman': {
    country: 'India', vibe: 'tropical',
    landmarks: ['Radhanagar Beach', 'Cellular Jail', 'Havelock Island', 'Neil Island', 'Ross Island', 'Baratang Island'],
    activities: ['Scuba diving at Havelock Island — crystal-clear waters', 'Visit Radhanagar Beach — Asia\'s best beach', 'Light & sound show at Cellular Jail (Kala Pani)', 'Snorkeling at Elephant Beach', 'Sea walking at North Bay Island', 'Kayaking through mangrove creeks', 'Visit Ross Island — abandoned British settlement', 'Sunset at Chidiya Tapu (Bird Island)'],
    food: [
      { name: 'New Lighthouse Restaurant', specialty: 'Fresh seafood — grilled lobster & fish curry by the beach', priceRange: '' },
      { name: 'Anju Coco Resto (Havelock)', specialty: 'Beach shack vibes — tandoori fish & coconut curry', priceRange: '' },
      { name: 'Icy Spicy', specialty: 'Best multi-cuisine in Port Blair — butter garlic crab & biryani', priceRange: '' },
      { name: 'Full Moon Café (Havelock)', specialty: 'Traveler favorite — wood-fired pizza, smoothie bowls & fresh catch', priceRange: '' },
    ],
    hotels: [
      { name: 'Taj Exotica Resort & Spa', description: 'Luxury beachfront resort on Havelock with private beach, spa, and overwater restaurant', priceRange: '' },
      { name: 'Zostel Havelock', description: 'Beach hostel with hammocks, diving packages, and island-hopping trips', priceRange: '' },
      { name: 'SeaShell Havelock', description: 'Mid-range comfort near Radhanagar Beach with pool and restaurant', priceRange: '' },
    ],
    tips: ['Book ferries between islands in advance — especially to Havelock', 'Best time: Nov–May (monsoon makes sea travel risky)', 'Carry cash — ATMs are limited on islands', 'Pre-book scuba diving sessions — slots fill fast in peak season'],
    packing: ['Swimwear & rash guard', 'Reef-safe sunscreen SPF 50+', 'Waterproof phone pouch', 'Snorkeling gear (or rent there)', 'Light cotton clothes', 'Mosquito repellent', 'Waterproof bag for boat rides', 'Underwater camera'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '03192-232694', hospitals: ['GB Pant Hospital Port Blair: 03192-233274', 'Community Health Centre Havelock: 03192-282150'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'andaman and nicobar': {
    country: 'India', vibe: 'tropical',
    landmarks: ['Radhanagar Beach', 'Cellular Jail', 'Havelock Island', 'Neil Island', 'Ross Island', 'Baratang Island'],
    activities: ['Scuba diving at Havelock Island — crystal-clear waters', 'Visit Radhanagar Beach — Asia\'s best beach', 'Light & sound show at Cellular Jail (Kala Pani)', 'Snorkeling at Elephant Beach', 'Sea walking at North Bay Island', 'Kayaking through mangrove creeks', 'Visit Ross Island — abandoned British settlement', 'Sunset at Chidiya Tapu (Bird Island)'],
    food: [
      { name: 'New Lighthouse Restaurant', specialty: 'Fresh seafood — grilled lobster & fish curry by the beach', priceRange: '' },
      { name: 'Anju Coco Resto (Havelock)', specialty: 'Beach shack vibes — tandoori fish & coconut curry', priceRange: '' },
      { name: 'Icy Spicy', specialty: 'Best multi-cuisine in Port Blair — butter garlic crab & biryani', priceRange: '' },
      { name: 'Full Moon Café (Havelock)', specialty: 'Traveler favorite — wood-fired pizza, smoothie bowls & fresh catch', priceRange: '' },
    ],
    hotels: [
      { name: 'Taj Exotica Resort & Spa', description: 'Luxury beachfront resort on Havelock with private beach, spa, and overwater restaurant', priceRange: '' },
      { name: 'Zostel Havelock', description: 'Beach hostel with hammocks, diving packages, and island-hopping trips', priceRange: '' },
      { name: 'SeaShell Havelock', description: 'Mid-range comfort near Radhanagar Beach with pool and restaurant', priceRange: '' },
    ],
    tips: ['Book ferries between islands in advance — especially to Havelock', 'Best time: Nov–May (monsoon makes sea travel risky)', 'Carry cash — ATMs are limited on islands', 'Pre-book scuba diving sessions — slots fill fast in peak season'],
    packing: ['Swimwear & rash guard', 'Reef-safe sunscreen SPF 50+', 'Waterproof phone pouch', 'Snorkeling gear (or rent there)', 'Light cotton clothes', 'Mosquito repellent', 'Waterproof bag for boat rides', 'Underwater camera'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '03192-232694', hospitals: ['GB Pant Hospital Port Blair: 03192-233274', 'Community Health Centre Havelock: 03192-282150'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'hampi': {
    country: 'India', vibe: 'heritage',
    landmarks: ['Virupaksha Temple', 'Vittala Temple (Stone Chariot)', 'Hampi Bazaar', 'Matanga Hill', 'Lotus Mahal', 'Elephant Stables'],
    activities: ['Sunrise from Matanga Hill — the best view of Hampi\'s ruins', 'Explore Vittala Temple & the iconic Stone Chariot', 'Visit the ancient Virupaksha Temple (still active)', 'Coracle boat ride on Tungabhadra River', 'Cycle through the ruins — Royal Enclosure & Queen\'s Bath', 'Boulder climbing & bouldering sessions', 'Explore the hippie island (Virupapur Gaddi) across the river', 'Sunset at Hemakuta Hill with temple silhouettes'],
    food: [
      { name: 'Mango Tree', specialty: 'Legendary riverside restaurant — banana leaf thali under mango trees', priceRange: '' },
      { name: 'Laughing Buddha (Hippie Island)', specialty: 'Chill café with Israeli food, smoothie bowls & river views', priceRange: '' },
      { name: 'Gopi Rooftop', specialty: 'Rooftop with Virupaksha Temple views — dosas & thali at sunset', priceRange: '' },
      { name: 'Tom & Jerry Café', specialty: 'Traveler favorite — pancakes, fresh juice & local meals', priceRange: '' },
    ],
    hotels: [
      { name: 'Evolve Back Hampi', description: 'Ultra-luxury heritage resort inspired by Vijayanagara empire with private pool villas', priceRange: '' },
      { name: 'Zostel Hampi', description: 'Budget hostel near Hampi Bazaar with ruins-view rooftop and cycling tours', priceRange: '' },
      { name: 'Heritage Resort Hampi', description: 'Mid-range cottage-style resort with pool and garden near the ruins', priceRange: '' },
    ],
    tips: ['Rent a bicycle or moped — ruins are spread over 26 sq km', 'Visit Matanga Hill at sunrise — it requires a 30-min climb', 'Best time: Oct–Mar (summers are extremely hot)', 'Hampi is a UNESCO World Heritage Site — don\'t damage any structures'],
    packing: ['Comfortable walking shoes', 'Sunscreen SPF 50+ & hat', 'Light cotton clothes', 'Reusable water bottle (lots of walking)', 'Camera', 'Small backpack', 'Torch/flashlight for ruins', 'Snacks & energy bars'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '08394-241339', hospitals: ['Government Hospital Hospet: 08394-228530', 'Shree Hospital Hospet: 08394-228066'] },
    budgetSplit: { accommodation: 0.25, food: 0.20, transport: 0.20, activities: 0.35 },
  },
  'kutch': {
    country: 'India', vibe: 'desert',
    landmarks: ['White Rann of Kutch', 'Kala Dungar (Black Hill)', 'Aina Mahal', 'Prag Mahal', 'Mandvi Beach', 'Dholavira (Indus Valley)'],
    activities: ['Full moon night at White Rann — surreal white desert experience', 'Visit during Rann Utsav festival (Nov–Feb) for cultural extravaganza', 'Explore Bhuj\'s Aina Mahal mirror palace', 'Sunset at Kala Dungar — highest point in Kutch', 'Visit Mandvi Beach & Vijay Vilas Palace', 'Explore Dholavira — ancient Indus Valley Civilization site', 'Visit Kutchi craft villages for embroidery & bandhani', 'Camel cart ride across the salt desert'],
    food: [
      { name: 'Sankalp Restaurant (Bhuj)', specialty: 'South Indian & Gujarati — masala dosa & Kutchi dabeli', priceRange: '' },
      { name: 'Hotel Prince (Bhuj)', specialty: 'Authentic Kutchi thali — kadhi, bajra rotla & stuffed vegetables', priceRange: '' },
      { name: 'Rann Utsav Food Court', specialty: 'Festival food stalls — Gujarati snacks, chai & local delicacies', priceRange: '' },
      { name: 'Green Rock (Bhuj)', specialty: 'Multi-cuisine with Gujarati specials — undhiyu & fafda jalebi', priceRange: '' },
    ],
    hotels: [
      { name: 'Rann Utsav Tent City', description: 'Luxury tent accommodation in the White Rann with cultural performances (seasonal)', priceRange: '' },
      { name: 'Hotel Ilark (Bhuj)', description: 'Budget-friendly stay in Bhuj city center with travel desk', priceRange: '' },
      { name: 'Regenta Resort Bhuj', description: 'Mid-range resort with pool, restaurant, and Kutchi architecture', priceRange: '' },
    ],
    tips: ['Rann Utsav (Nov–Feb) is the best time — book tents months in advance', 'Full moon nights make the White Rann glow — plan accordingly', 'Bhuj is the base — explore Kutch by hiring a local vehicle', 'Visit craft villages to buy authentic Kutchi embroidery directly from artisans'],
    packing: ['Light cotton clothes', 'Warm jacket (desert nights are cold)', 'Sunscreen & hat', 'Camera with extra battery', 'Comfortable walking shoes', 'Scarf for sand protection', 'Reusable water bottle', 'Torch/flashlight'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '02832-220004', hospitals: ['GK General Hospital Bhuj: 02832-250333', 'Kutch Hospital: 02832-252305'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'rann of kutch': {
    country: 'India', vibe: 'desert',
    landmarks: ['White Rann of Kutch', 'Kala Dungar (Black Hill)', 'Aina Mahal', 'Prag Mahal', 'Mandvi Beach', 'Dholavira (Indus Valley)'],
    activities: ['Full moon night at White Rann — surreal white desert experience', 'Visit during Rann Utsav festival (Nov–Feb) for cultural extravaganza', 'Explore Bhuj\'s Aina Mahal mirror palace', 'Sunset at Kala Dungar — highest point in Kutch', 'Visit Mandvi Beach & Vijay Vilas Palace', 'Explore Dholavira — ancient Indus Valley Civilization site', 'Visit Kutchi craft villages for embroidery & bandhani', 'Camel cart ride across the salt desert'],
    food: [
      { name: 'Sankalp Restaurant (Bhuj)', specialty: 'South Indian & Gujarati — masala dosa & Kutchi dabeli', priceRange: '' },
      { name: 'Hotel Prince (Bhuj)', specialty: 'Authentic Kutchi thali — kadhi, bajra rotla & stuffed vegetables', priceRange: '' },
      { name: 'Rann Utsav Food Court', specialty: 'Festival food stalls — Gujarati snacks, chai & local delicacies', priceRange: '' },
      { name: 'Green Rock (Bhuj)', specialty: 'Multi-cuisine with Gujarati specials — undhiyu & fafda jalebi', priceRange: '' },
    ],
    hotels: [
      { name: 'Rann Utsav Tent City', description: 'Luxury tent accommodation in the White Rann with cultural performances (seasonal)', priceRange: '' },
      { name: 'Hotel Ilark (Bhuj)', description: 'Budget-friendly stay in Bhuj city center with travel desk', priceRange: '' },
      { name: 'Regenta Resort Bhuj', description: 'Mid-range resort with pool, restaurant, and Kutchi architecture', priceRange: '' },
    ],
    tips: ['Rann Utsav (Nov–Feb) is the best time — book tents months in advance', 'Full moon nights make the White Rann glow — plan accordingly', 'Bhuj is the base — explore Kutch by hiring a local vehicle', 'Visit craft villages to buy authentic Kutchi embroidery directly from artisans'],
    packing: ['Light cotton clothes', 'Warm jacket (desert nights are cold)', 'Sunscreen & hat', 'Camera with extra battery', 'Comfortable walking shoes', 'Scarf for sand protection', 'Reusable water bottle', 'Torch/flashlight'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '02832-220004', hospitals: ['GK General Hospital Bhuj: 02832-250333', 'Kutch Hospital: 02832-252305'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.25, activities: 0.25 },
  },
  'kodaikanal': {
    country: 'India', vibe: 'hill station',
    landmarks: ['Kodaikanal Lake', 'Coaker\'s Walk', 'Pillar Rocks', 'Bryant Park', 'Dolphin\'s Nose', 'Pine Forest'],
    activities: ['Boating & cycling around Kodaikanal Lake', 'Walk along Coaker\'s Walk for valley views', 'Visit Pillar Rocks — three giant granite pillars', 'Explore Bryant Park — beautifully landscaped gardens', 'Trek to Dolphin\'s Nose viewpoint', 'Visit Pine Forest for a surreal walking experience', 'Explore Guna Caves (Devil\'s Kitchen)', 'Shopping for homemade chocolates & eucalyptus oil'],
    food: [
      { name: 'Cloud Street', specialty: 'Cozy café — wood-fired pizza, pasta & hot chocolate with misty views', priceRange: '' },
      { name: 'Tava Restaurant', specialty: 'Multi-cuisine with Kodai views — North Indian & Chinese', priceRange: '' },
      { name: 'Pastry Cottage', specialty: 'Legendary cakes & pastries — chocolate truffle is a must', priceRange: '' },
      { name: 'Aby\'s Café', specialty: 'Rustic café — banana pancakes, French toast & espresso', priceRange: '' },
    ],
    hotels: [
      { name: 'The Carlton', description: 'Grand heritage hotel overlooking Kodai Lake with 7 acres of gardens and spa', priceRange: '' },
      { name: 'Zostel Kodaikanal', description: 'Hilltop hostel with valley views, bonfire, and trekking groups', priceRange: '' },
      { name: 'Hotel Kodai International', description: 'Mid-range comfort near the lake with restaurant and travel desk', priceRange: '' },
    ],
    tips: ['Kodaikanal is called the Princess of Hill Stations — explore by foot', 'Buy homemade chocolates — they\'re Kodai\'s specialty', 'Best time: Apr–Jun & Sep–Nov (monsoon is misty but beautiful)', 'Carry warm clothes — even summer evenings are chilly'],
    packing: ['Warm jacket & sweaters', 'Comfortable walking shoes', 'Rain jacket', 'Camera', 'Sunscreen', 'Reusable water bottle', 'Power bank', 'Snacks for treks'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '04542-241675', hospitals: ['Van Allen Hospital: 04542-240232', 'Government Hospital Kodaikanal: 04542-240292'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'mount abu': {
    country: 'India', vibe: 'hill station',
    landmarks: ['Dilwara Temples', 'Nakki Lake', 'Guru Shikhar', 'Sunset Point', 'Achalgarh Fort', 'Mount Abu Wildlife Sanctuary'],
    activities: ['Visit Dilwara Jain Temples — India\'s finest marble carvings', 'Boating on Nakki Lake', 'Trek to Guru Shikhar — highest peak in Rajasthan', 'Watch sunset from Sunset Point', 'Explore Achalgarh Fort & Achaleshwar Temple', 'Visit Mount Abu Wildlife Sanctuary for leopards & sloth bears', 'Explore Trevor\'s Crocodile Park', 'Shopping at Nakki Lake market for Rajasthani crafts'],
    food: [
      { name: 'Arbuda Restaurant', specialty: 'Authentic Rajasthani thali — dal baati churma & gatte ki sabzi', priceRange: '' },
      { name: 'Sankalp Restaurant', specialty: 'South Indian — crispy dosas & filter coffee in the hills', priceRange: '' },
      { name: 'Jodhpur Bhojanalaya', specialty: 'Pure vegetarian Marwari food — spicy mirchi vada & kadhi pakora', priceRange: '' },
      { name: 'Chacha Café', specialty: 'Budget traveler spot — Maggi, tea & snacks with lake views', priceRange: '' },
    ],
    hotels: [
      { name: 'The Jaipur House (Taj)', description: 'Former royal summer palace turned heritage hotel with regal gardens and views', priceRange: '' },
      { name: 'Hotel Hilltone', description: 'Budget-friendly near Nakki Lake with restaurant and travel desk', priceRange: '' },
      { name: 'Hotel Cama Rajputana Club Resort', description: 'Mid-range heritage property with pool, tennis court, and mountain views', priceRange: '' },
    ],
    tips: ['Dilwara Temples are closed 12–2 PM — plan morning or afternoon visit', 'Mount Abu is Rajasthan\'s only hill station — perfect escape from desert heat', 'Best time: Oct–Mar (summers are pleasant, winters are cold)', 'Photography is not allowed inside Dilwara Temples'],
    packing: ['Warm layers (winters are cold)', 'Comfortable walking shoes', 'Sunscreen & hat', 'Camera', 'Reusable water bottle', 'Small backpack', 'Light rain jacket', 'Modest clothing for temple visits'],
    emergency: { police: '100', ambulance: '108', tourismHelpline: '02974-235191', hospitals: ['Government Hospital Mount Abu: 02974-235130', 'Global Hospital: 02974-235888'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },

  // ─── International ───
  'paris': {
    country: 'France', vibe: 'romantic',
    landmarks: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Arc de Triomphe', 'Sacré-Cœur', 'Musée d\'Orsay'],
    activities: ['Sunrise at Trocadéro with Eiffel Tower views', 'Explore the Louvre (book skip-the-line tickets)', 'Stroll along the Seine at sunset', 'Visit Montmartre & Sacré-Cœur', 'Explore Le Marais neighborhood', 'Day trip to Palace of Versailles', 'Pastry tasting walking tour', 'Evening Seine river cruise'],
    food: [
      { name: 'Le Bouillon Chartier', specialty: 'Iconic Parisian brasserie — French classics at local prices since 1896', priceRange: '' },
      { name: 'L\'As du Fallafel (Le Marais)', specialty: 'Best falafel in Paris — always a queue, always worth it', priceRange: '' },
      { name: 'Pierre Hermé', specialty: 'World-famous macarons & pastries', priceRange: '' },
      { name: 'Le Comptoir du Panthéon', specialty: 'Classic French bistro with croque-monsieur & wine', priceRange: '' },
      { name: 'Chez Janou', specialty: 'Legendary chocolate mousse & Provençal cuisine', priceRange: '' },
    ],
    hotels: [
      { name: 'Hôtel Plaza Athénée', description: 'Iconic luxury on Avenue Montaigne with Eiffel Tower views and Dior spa', priceRange: '' },
      { name: 'Generator Paris', description: 'Stylish hostel near Canal Saint-Martin with rooftop terrace and bar', priceRange: '' },
      { name: 'Hôtel Monge', description: 'Charming boutique hotel in the Latin Quarter near Panthéon', priceRange: '' },
    ],
    tips: ['Buy a Paris Museum Pass for skip-the-line access', 'The Metro is the fastest way to get around — buy a Navigo card', 'Most museums are closed on Tuesdays', 'Say "Bonjour" before any interaction — it\'s essential etiquette'],
    packing: ['Comfortable walking shoes','Layers for variable weather','Universal power adapter','Compact umbrella','Stylish casual clothes','Reusable tote bag','Camera','Scarf (doubles as style + warmth)'],
    emergency: { police: '17', ambulance: '15', tourismHelpline: '+33 1 49 52 42 52', hospitals: ['Hôpital Saint-Louis: +33 1 42 49 49 49', 'American Hospital of Paris: +33 1 46 41 25 25'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
  },
  'tokyo': {
    country: 'Japan', vibe: 'cultural',
    landmarks: ['Sensō-ji Temple', 'Shibuya Crossing', 'Meiji Shrine', 'Tokyo Skytree', 'Imperial Palace', 'Tsukiji Outer Market'],
    activities: ['Visit Sensō-ji Temple at dawn', 'Experience Shibuya Crossing at night', 'Explore Akihabara electric town', 'Sushi breakfast at Tsukiji Market', 'Peaceful walk through Meiji Shrine forest', 'Visit teamLab Borderless digital art museum', 'Shop in Harajuku & Takeshita Street', 'Evening views from Tokyo Skytree'],
    food: [
      { name: 'Ichiran Ramen (Shibuya)', specialty: 'Private-booth tonkotsu ramen — customize everything', priceRange: '' },
      { name: 'Tsukiji Sushi Dai', specialty: 'Omakase sushi with the freshest fish in Tokyo', priceRange: '' },
      { name: 'Gonpachi Nishi-Azabu', specialty: 'The "Kill Bill" restaurant — yakitori and soba', priceRange: '' },
      { name: 'Afuri Ramen', specialty: 'Light yuzu shio ramen — a refreshing twist', priceRange: '' },
      { name: 'Gyukatsu Motomura', specialty: 'Deep-fried beef cutlet cooked on a hot stone', priceRange: '' },
    ],
    hotels: [
      { name: 'Park Hyatt Tokyo', description: 'Iconic luxury hotel from "Lost in Translation" with panoramic city views', priceRange: '' },
      { name: 'Nine Hours Capsule Hotel', description: 'Futuristic capsule hotel experience — clean, minimalist, very Japanese', priceRange: '' },
      { name: 'Hotel Gracery Shinjuku', description: 'Mid-range comfort in Kabukicho with rooftop Godzilla statue', priceRange: '' },
    ],
    tips: ['Get a 7-day Japan Rail Pass for unlimited travel', 'IC card (Suica/Pasmo) works for trains, buses, and vending machines', 'Carry cash — many places don\'t accept cards', 'Bow slightly when greeting — it\'s respectful'],
    packing: ['Comfortable walking shoes','Portable WiFi or eSIM','Power adapter (Type A)','Compact daypack','Rain jacket','Hand towel (public restrooms may lack them)','Translation app downloaded offline','Reusable chopsticks'],
    emergency: { police: '110', ambulance: '119', tourismHelpline: '+81-50-3816-2787', hospitals: ['St. Luke\'s International Hospital: +81-3-3541-5151', 'Tokyo Medical University Hospital: +81-3-3342-6111'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.20, activities: 0.20 },
  },
  'bali': {
    country: 'Indonesia', vibe: 'tropical',
    landmarks: ['Tanah Lot Temple', 'Ubud Rice Terraces', 'Uluwatu Temple', 'Sacred Monkey Forest', 'Mount Batur'],
    activities: ['Sunrise trek up Mount Batur', 'Visit Tegallalang Rice Terraces', 'Watch Kecak dance at Uluwatu sunset', 'Explore Ubud art market', 'Snorkeling at Nusa Penida', 'Balinese cooking class', 'Visit Tirta Empul holy spring temple', 'Beach club day at Seminyak'],
    food: [
      { name: 'Warung Babi Guling Ibu Oka', specialty: 'Famous suckling pig in Ubud — Anthony Bourdain approved', priceRange: '' },
      { name: 'Locavore', specialty: 'Asia\'s top sustainable fine dining — foraged ingredients', priceRange: '' },
      { name: 'Warung Makan Bu Rus', specialty: 'Authentic nasi campur with sambal — local gem', priceRange: '' },
      { name: 'La Laguna Beach Bar', specialty: 'Bohemian beachfront dining with gypsy wagon vibes', priceRange: '' },
    ],
    hotels: [
      { name: 'Viceroy Bali', description: 'Ultra-luxury valley resort in Ubud with infinity pools and helicopter pad', priceRange: '' },
      { name: 'Capsule Hotel Bali', description: 'Trendy budget capsule in Seminyak — pool, co-working, and social area', priceRange: '' },
      { name: 'The Kayon Jungle Resort', description: 'Mid-range escape in Ubud with terraced infinity pool overlooking the jungle', priceRange: '' },
    ],
    tips: ['Rent a scooter ($5/day) — but get an international driving permit', 'Always carry small bills for temple donations', 'Avoid Kuta if you want authentic Bali — head to Ubud or Canggu', 'Barter at markets — start at 30% of asking price'],
    packing: ['Sarong (required for temples)','Reef-safe sunscreen','Waterproof phone case','Light breathable clothes','Mosquito repellent','Snorkeling gear or water shoes','Camera','First aid basics'],
    emergency: { police: '110', ambulance: '118', tourismHelpline: '+62-361-224111', hospitals: ['BIMC Hospital Kuta: +62-361-761263', 'Kasih Ibu Hospital: +62-361-223036'] },
    budgetSplit: { accommodation: 0.30, food: 0.20, transport: 0.20, activities: 0.30 },
  },
  'dubai': {
    country: 'UAE', vibe: 'luxury',
    landmarks: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Marina', 'Dubai Mall', 'Gold Souk', 'Museum of the Future'],
    activities: ['Sunrise from Burj Khalifa observation deck', 'Desert safari with dune bashing & BBQ dinner', 'Visit the Dubai Fountain show', 'Explore Dubai Creek & Old Souk by abra boat', 'Aquaventure Waterpark at Atlantis', 'Visit Museum of the Future', 'Shopping in Dubai Mall', 'Dhow cruise dinner on the Marina'],
    food: [
      { name: 'Al Ustad Special Kebab', specialty: 'Legendary Iranian kebabs in Bur Dubai since 1978', priceRange: '' },
      { name: 'Ravi Restaurant', specialty: 'Iconic Pakistani food — butter chicken & naan', priceRange: '' },
      { name: 'At.mosphere (Burj Khalifa)', specialty: 'Fine dining at 442m — the world\'s highest restaurant', priceRange: '' },
      { name: 'Salt', specialty: 'Gourmet burgers from a food truck — Kite Beach favorite', priceRange: '' },
    ],
    hotels: [
      { name: 'Atlantis, The Palm', description: 'Iconic resort on Palm Jumeirah with waterpark, aquarium, and underwater suites', priceRange: '' },
      { name: 'Rove Downtown', description: 'Affordable urban hotel near Dubai Mall with rooftop pool and Burj Khalifa views', priceRange: '' },
      { name: 'Address Downtown', description: 'Premium 5-star in the heart of Downtown with direct Dubai Mall access', priceRange: '' },
    ],
    tips: ['Visit the souks in the morning when it\'s cooler', 'Dress modestly in public areas — shoulders & knees covered', 'Friday is the weekend — many brunches have deals', 'The Dubai Metro is clean, safe, and connects major attractions'],
    packing: ['Light, modest clothing','High SPF sunscreen','Sunglasses & hat','Comfortable walking shoes','Swimwear for hotels/beaches','Power adapter (UK Type G)','Reusable water bottle','Evening semi-formal outfit'],
    emergency: { police: '999', ambulance: '998', tourismHelpline: '600-555559', hospitals: ['Rashid Hospital: 04-2192000', 'American Hospital Dubai: 04-3775500'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
  },
  'bangkok': {
    country: 'Thailand', vibe: 'vibrant',
    landmarks: ['Grand Palace', 'Wat Pho', 'Wat Arun', 'Chatuchak Weekend Market', 'Khao San Road'],
    activities: ['Visit the Grand Palace at opening time', 'Get a traditional Thai massage at Wat Pho', 'Sunrise boat ride to Wat Arun', 'Street food tour in Chinatown (Yaowarat)', 'Shop at Chatuchak Weekend Market', 'Explore Jim Thompson House', 'Rooftop cocktails at Sky Bar', 'Floating market day trip (Damnoen Saduak)'],
    food: [
      { name: 'Jay Fai', specialty: 'Michelin-starred street food — crab omelette legend', priceRange: '' },
      { name: 'Thipsamai', specialty: 'Best pad Thai in Bangkok — always a queue', priceRange: '' },
      { name: 'Som Tam Nua (Siam Square)', specialty: 'Crispy fried chicken & spicy papaya salad', priceRange: '' },
      { name: 'Yaowarat Road Stalls', specialty: 'Night street food — grilled seafood, mango sticky rice', priceRange: '' },
    ],
    hotels: [
      { name: 'Mandarin Oriental Bangkok', description: 'Legendary riverside luxury with world-class spa — since 1876', priceRange: '' },
      { name: 'NapPark Hostel', description: 'Award-winning backpacker hostel near Khao San Road with pods', priceRange: '' },
      { name: 'Hotel Indigo Bangkok', description: 'Boutique design hotel on Wireless Road with infinity rooftop pool', priceRange: '' },
    ],
    tips: ['BTS Skytrain & MRT are fastest — avoid tuk-tuks for long distances', 'Always negotiate tuk-tuk/taxi prices before getting in', 'Temples require covered shoulders & knees', 'Street food tip: follow the queues — locals know best'],
    packing: ['Lightweight breathable clothes','Shoes that slip on/off (for temples)','Umbrella or rain poncho','Sunscreen','Insect repellent','Small crossbody bag','Power adapter (multi-type)','Wet wipes'],
    emergency: { police: '191', ambulance: '1669', tourismHelpline: '1672', hospitals: ['Bumrungrad International Hospital: +66-2-066-8888', 'Bangkok Hospital: +66-2-310-3000'] },
    budgetSplit: { accommodation: 0.30, food: 0.25, transport: 0.15, activities: 0.30 },
  },
  'london': {
    country: 'United Kingdom', vibe: 'historic',
    landmarks: ['Big Ben & Westminster', 'Tower of London', 'Buckingham Palace', 'British Museum', 'Tower Bridge'],
    activities: ['Watch Changing of the Guard at Buckingham Palace', 'Explore the British Museum (free!)', 'Walk across Tower Bridge', 'Visit Warner Bros. Harry Potter Studio', 'Afternoon tea experience', 'Stroll through Hyde Park', 'Explore Borough Market', 'West End theatre show'],
    food: [
      { name: 'Dishoom (King\'s Cross)', specialty: 'Bombay-style café — bacon naan roll & black daal', priceRange: '' },
      { name: 'Borough Market Stalls', specialty: 'Artisan food market — cheese, pastries, global bites', priceRange: '' },
      { name: 'The Ivy', specialty: 'Classic British brasserie — shepherd\'s pie & fish and chips', priceRange: '' },
      { name: 'Brick Lane Beigel Bake', specialty: '24-hour salt beef bagels — a London institution', priceRange: '' },
    ],
    hotels: [
      { name: 'The Savoy', description: 'Iconic Thames-side luxury hotel with Art Deco elegance since 1889', priceRange: '' },
      { name: 'Generator London', description: 'Social hostel in Russell Square with bar, lounge, and events', priceRange: '' },
      { name: 'The Hoxton, Shoreditch', description: 'Trendy boutique hotel with complimentary breakfast bags and rooftop grill', priceRange: '' },
    ],
    tips: ['Get an Oyster card or use contactless for all public transport', 'Many top museums are FREE — British Museum, Tate Modern, National Gallery', 'Book theatre tickets day-of at TKTS booth for 50% off', 'Carry an umbrella — rain is unpredictable year-round'],
    packing: ['Waterproof jacket','Comfortable walking shoes','Umbrella','Layers (weather changes fast)','UK power adapter (Type G)','Oyster card or contactless bank card','Camera','Smart evening outfit'],
    emergency: { police: '999', ambulance: '999', tourismHelpline: '+44-20-7234-5800', hospitals: ['St Thomas\' Hospital: +44-20-7188-7188', 'University College Hospital: +44-20-3456-7890'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.20, activities: 0.20 },
  },
  'new york': {
    country: 'USA', vibe: 'urban',
    landmarks: ['Statue of Liberty', 'Times Square', 'Central Park', 'Empire State Building', 'Brooklyn Bridge'],
    activities: ['Sunrise at Brooklyn Bridge', 'Walk through Central Park', 'Visit Top of the Rock for skyline views', 'Explore the Metropolitan Museum of Art', 'Broadway show in Times Square', 'Ferry to Statue of Liberty & Ellis Island', 'Food tour in Chelsea Market', 'Sunset from The Edge observation deck'],
    food: [
      { name: 'Joe\'s Pizza (Greenwich Village)', specialty: 'Iconic New York-style pizza slice — since 1975', priceRange: '' },
      { name: 'Katz\'s Delicatessen', specialty: 'Legendary pastrami sandwich — a NYC institution since 1888', priceRange: '' },
      { name: 'Los Tacos No. 1 (Chelsea Market)', specialty: 'Best tacos in Manhattan — always packed', priceRange: '' },
      { name: 'Peter Luger Steak House', specialty: 'Porterhouse steak — Brooklyn\'s finest since 1887', priceRange: '' },
    ],
    hotels: [
      { name: 'The Plaza Hotel', description: 'Historic luxury on Fifth Avenue facing Central Park — a NYC icon', priceRange: '' },
      { name: 'HI New York City Hostel', description: 'Large, clean hostel on the Upper West Side with garden and events', priceRange: '' },
      { name: 'citizenM New York Bowery', description: 'Modern, tech-forward hotel in Lower East Side with rooftop bar', priceRange: '' },
    ],
    tips: ['Get a 7-day unlimited MetroCard for subway & bus rides', 'Walk as much as possible — Manhattan is best explored on foot', 'Book Broadway tickets via TKTS or lottery for deals', 'Tipping 18-20% is standard at restaurants'],
    packing: ['Comfortable walking shoes (you\'ll walk 10+ miles/day)','Layers for varying temps','Portable charger','MetroCard or OMNY-enabled card','Camera','Compact umbrella','Crossbody bag for safety','Smart casual evening clothes'],
    emergency: { police: '911', ambulance: '911', tourismHelpline: '311', hospitals: ['NewYork-Presbyterian: +1-212-305-2500','Mount Sinai Hospital: +1-212-241-6500'] },
    budgetSplit: { accommodation: 0.40, food: 0.25, transport: 0.15, activities: 0.20 },
  },
  'singapore': {
    country: 'Singapore', vibe: 'modern',
    landmarks: ['Marina Bay Sands', 'Gardens by the Bay', 'Sentosa Island', 'Merlion Park', 'Chinatown', 'Little India'],
    activities: ['Light show at Gardens by the Bay Supertrees', 'Visit Marina Bay Sands SkyPark', 'Explore Sentosa Island beaches & Universal Studios', 'Hawker center food tour', 'Walk through Chinatown & Little India', 'Night Safari at Singapore Zoo', 'Clarke Quay riverside nightlife', 'Visit ArtScience Museum'],
    food: [
      { name: 'Liao Fan Hawker Chan', specialty: 'World\'s cheapest Michelin-starred meal — soy chicken rice', priceRange: '' },
      { name: 'Maxwell Food Centre', specialty: 'Hawker paradise — Tian Tian chicken rice & char kway teow', priceRange: '' },
      { name: 'Jumbo Seafood', specialty: 'Signature chilli crab — Singapore\'s national dish', priceRange: '' },
      { name: 'Ya Kun Kaya Toast', specialty: 'Iconic kaya toast & soft-boiled eggs — Singapore breakfast staple', priceRange: '' },
    ],
    hotels: [
      { name: 'Marina Bay Sands', description: 'Iconic infinity pool hotel with SkyPark — the Singapore landmark', priceRange: '' },
      { name: 'The Pod @ Beach Road', description: 'Modern capsule hotel in Kampong Glam with co-working space', priceRange: '' },
      { name: 'Hotel Jen Tanglin', description: 'Comfortable mid-range near Orchard Road with pool and family-friendly amenities', priceRange: '' },
    ],
    tips: ['MRT is the best way to get around — clean, safe, cheap', 'Hawker centers are where locals eat — try them all', 'Don\'t chew gum in public — it\'s actually illegal', 'Visit Gardens by the Bay at night for the free light show'],
    packing: ['Light, breathable clothes','Umbrella (daily tropical showers)','Comfortable walking shoes','Sunscreen','Reusable water bottle','Power adapter (Type G)','Light cardigan (AC is freezing indoors)','Camera'],
    emergency: { police: '999', ambulance: '995', tourismHelpline: '1800-736-2000', hospitals: ['Singapore General Hospital: +65-6222-3322', 'Mount Elizabeth Hospital: +65-6731-2218'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
  },
};

// ───── Fallback / Generic Generator ─────
function getGenericDestData(destination) {
  return {
    country: 'Unknown',
    vibe: 'exploration',
    landmarks: [`${destination} Old Town`, `${destination} Central Market`, `${destination} Main Cathedral`, `${destination} National Museum`, `${destination} City Park`],
    activities: [
      `Walking tour of ${destination} old town & historic center`,
      `Visit the local central market for fresh produce & crafts`,
      `Explore the main museum and cultural exhibits`,
      `Scenic viewpoint or observation deck visit`,
      `Food tasting tour through the local neighborhood`,
      `Visit a botanical garden or city park`,
      `Sunset walk along the waterfront or hilltop`,
      `Evening cultural performance or live music`,
    ],
    food: [
      { name: `${destination} Central Market Food Hall`, specialty: 'Local specialties and street food under one roof', priceRange: '' },
      { name: `Old Town Café & Bistro`, specialty: 'Traditional recipes with a modern twist', priceRange: '' },
      { name: `The Local Kitchen`, specialty: 'Farm-to-table dining with seasonal ingredients', priceRange: '' },
      { name: `Street Food Corner`, specialty: 'Authentic street-side bites loved by locals', priceRange: '' },
    ],
    hotels: [
      { name: `${destination} Grand Hotel`, description: `Premium hotel in the city center with pool, spa, and concierge services`, priceRange: '' },
      { name: `${destination} Backpackers Hostel`, description: 'Clean, social hostel with dorms, common kitchen, and travel desk', priceRange: '' },
      { name: `${destination} Boutique Inn`, description: 'Charming mid-range stay in a prime location with local character', priceRange: '' },
    ],
    tips: [
      'Learn a few basic local phrases — locals appreciate the effort',
      'Use public transport or walk to save money and see more',
      'Keep copies of your passport and important documents',
      'Check local customs about tipping and dress codes',
    ],
    packing: ['Comfortable walking shoes','Universal power adapter','Reusable water bottle','Sunscreen','Travel first aid kit','Camera','Layers for weather changes','Small daypack'],
    emergency: { police: 'Local emergency number', ambulance: 'Local emergency number', tourismHelpline: 'Check local tourism office', hospitals: ['Ask hotel concierge for nearest hospital'] },
    budgetSplit: { accommodation: 0.35, food: 0.25, transport: 0.20, activities: 0.20 },
  };
}

// ───── Price Generator ─────
function generatePrices(destData, budget, currency) {
  const sym = currency.symbol;
  const bSplit = destData.budgetSplit;
  const perDay = budget * 0.1; // rough per-day baseline

  // Hotel price ranges
  const hotelBudgets = [
    [perDay * 0.8, perDay * 1.2],   // luxury
    [perDay * 0.1, perDay * 0.25],  // budget
    [perDay * 0.3, perDay * 0.6],   // mid
  ];
  destData.hotels.forEach((h, i) => {
    const range = hotelBudgets[i] || hotelBudgets[2];
    h.priceRange = `${sym}${Math.round(range[0]).toLocaleString()} – ${sym}${Math.round(range[1]).toLocaleString()} per night`;
  });

  // Food price ranges
  const foodBudgets = [
    [perDay * 0.05, perDay * 0.15],
    [perDay * 0.02, perDay * 0.06],
    [perDay * 0.08, perDay * 0.25],
    [perDay * 0.03, perDay * 0.08],
    [perDay * 0.04, perDay * 0.12],
  ];
  destData.food.forEach((f, i) => {
    const range = foodBudgets[i % foodBudgets.length];
    f.priceRange = `${sym}${Math.round(range[0]).toLocaleString()} – ${sym}${Math.round(range[1]).toLocaleString()} per person`;
  });

  return destData;
}

// ───── Itinerary Builder ─────
function buildItinerary(destData, numDays) {
  const dayThemes = ['Arrival & Exploration', 'Cultural Deep Dive', 'Adventure & Nature', 'Local Experiences', 'Hidden Gems', 'Leisure & Shopping', 'Final Exploration & Departure'];
  const itinerary = [];
  const usedActivities = new Set();

  for (let d = 1; d <= numDays; d++) {
    const pickActivity = () => {
      for (const act of destData.activities) {
        if (!usedActivities.has(act)) {
          usedActivities.add(act);
          return act;
        }
      }
      // If all used, cycle
      const idx = (d * 3 + Math.floor(Math.random() * destData.activities.length)) % destData.activities.length;
      return destData.activities[idx];
    };

    const pickLandmark = () => {
      const idx = (d - 1) % destData.landmarks.length;
      return destData.landmarks[idx];
    };

    let morning, afternoon, evening;

    if (d === 1) {
      morning = `Arrive and check into your hotel. Freshen up and get oriented with the neighborhood`;
      afternoon = `Light exploration — visit ${pickLandmark()} and take in the atmosphere`;
      evening = `Welcome dinner at a local restaurant. Try the signature dishes and rest up for tomorrow`;
    } else if (d === numDays) {
      morning = `Final breakfast and last-minute souvenir shopping at local markets`;
      afternoon = `Visit ${pickLandmark()} if not already covered. Pack and prepare for departure`;
      evening = `Farewell dinner — revisit your favorite spot or try somewhere new. Depart or rest for early flight`;
    } else {
      morning = pickActivity();
      afternoon = pickActivity();
      evening = `Dinner and ${['explore the nightlife scene', 'relax at a rooftop café', 'enjoy a sunset viewpoint', 'attend a cultural performance', 'take an evening walking tour'][d % 5]}`;
    }

    itinerary.push({
      day: d,
      title: dayThemes[(d - 1) % dayThemes.length],
      morning,
      afternoon,
      evening,
    });
  }

  return itinerary;
}

// ───── Date Formatter ─────
function formatDateRange(startStr, endStr) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const s = new Date(startStr);
  const e = new Date(endStr);
  return `${months[s.getMonth()]} ${s.getDate()} – ${months[e.getMonth()]} ${e.getDate()}, ${e.getFullYear()}`;
}

// ───── Gemini AI Integration ─────

async function fetchDestDataFromGeminiClient(params, numDays, budget, currency, apiKey) {
  const prompt = getGeminiPrompt(params, numDays, budget, currency);
  try {
    const response = await fetch(`${CONFIG.API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2 }
      })
    });
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    const data = await response.json();
    return parseGeminiResponse(data.candidates[0].content.parts[0].text);
  } catch (error) {
    console.warn("Client API Error:", error);
    return null;
  }
}

async function fetchDestDataFromGeminiServer(params, numDays, budget, currency) {
  const prompt = getGeminiPrompt(params, numDays, budget, currency);
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    if (!response.ok) throw new Error(`Server API Error: ${response.status}`);
    const data = await response.json();
    return parseGeminiResponse(data.candidates[0].content.parts[0].text);
  } catch (error) {
    console.warn("Server API Error. Falling back to offline.", error);
    return null;
  }
}

function getGeminiPrompt(params, numDays, budget, currency) {
  return `You are an expert local travel guide. Create detailed, curated travel data for ${params.destination} for a ${numDays}-day trip.
The traveler has a budget of ${budget} ${currency.code}.
Their origin: ${params.origin || 'unknown'}.
Their preferences: ${params.preferences || 'None provided'}.

Return the result STRICTLY as a JSON object matching this exact structure (no markdown, no backticks, purely valid JSON):
{
  "country": "Country Name",
  "vibe": "Short vibe description",
  "landmarks": ["Landmark 1", "Landmark 2", "Landmark 3", "Landmark 4", "Landmark 5"],
  "activities": ["Activity 1", "Activity 2", "Activity 3", "Activity 4", "Activity 5"],
  "food": [
    { "name": "Restaurant Name", "specialty": "What it is famous for", "priceRange": "" }
  ],
  "hotels": [
    { "name": "Luxury Hotel", "description": "Great", "priceRange": "" }
  ],
  "tips": ["Tip 1", "Tip 2"],
  "packing": ["Item 1", "Item 2"],
  "emergency": {
    "police": "local number",
    "ambulance": "local number",
    "tourismHelpline": "N/A",
    "hospitals": ["Hospital 1"]
  },
  "budgetSplit": {
    "accommodation": 0.35,
    "food": 0.25,
    "transport": 0.20,
    "activities": 0.20
  }
}
Note: Ensure budgetSplit values add up to exactly 1.0! Provide REAL, hyper-specific places. Keep priceRange empty strings.`;
}

function parseGeminiResponse(textRes) {
  try {
    const jsonStr = textRes.replace(/```json\n?|```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse Gemini JSON:", e);
    return null;
  }
}

// ───── Main Generator ─────

/**
 * Generate a trip plan
 * @param {object} params - Trip parameters
 * @returns {Promise<object>} Trip data
 */
async function generateTrip(params) {
  const currency = getSelectedCurrency();
  const budget = Number(params.budget);
  
  // Calculate days
  const startDate = new Date(params.startDate);
  const endDate = new Date(params.endDate);
  const numDays = Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1);

  let destData = null;
  const apiKey = getApiKey();

  // 1. Try Client Gemini API if explicit key is provided (local overrides)
  if (apiKey) {
    console.log('Trying Client API');
    destData = await fetchDestDataFromGeminiClient(params, numDays, budget, currency, apiKey);
  }

  // 2. Try Vercel Serverless Backend (if running on a server and client failed/omitted)
  if (!destData && window.location.protocol.startsWith('http')) {
    console.log('Trying Serverless API');
    destData = await fetchDestDataFromGeminiServer(params, numDays, budget, currency);
  }

  // 2. Fallback to Local Offline DB
  if (!destData) {
    // Simulate a brief "thinking" delay for UX
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1500));

    const destKey = params.destination.toLowerCase().trim();
    for (const key of Object.keys(DEST_DB)) {
      if (destKey.includes(key) || key.includes(destKey)) {
        destData = JSON.parse(JSON.stringify(DEST_DB[key])); // deep clone
        break;
      }
    }
  }

  if (!destData) {
    destData = getGenericDestData(params.destination);
  }

  // Generate prices based on budget
  generatePrices(destData, budget, currency);

  // Build budget breakdown
  const bs = destData.budgetSplit;
  const budgetBreakdown = {
    accommodation: Math.round(budget * bs.accommodation),
    food: Math.round(budget * bs.food),
    transport: Math.round(budget * bs.transport),
    activities: Math.round(budget * bs.activities),
  };

  // Build itinerary
  const itinerary = buildItinerary(destData, numDays);

  // Build destination name
  const destName = params.destination.charAt(0).toUpperCase() + params.destination.slice(1);
  const fullDest = destData.country !== 'Unknown'
    ? `${destName}, ${destData.country}`
    : destName;

  return {
    destination: fullDest,
    dates: formatDateRange(params.startDate, params.endDate),
    duration: `${numDays} day${numDays > 1 ? 's' : ''}`,
    totalBudget: budget,
    currencyCode: currency.code,
    currencySymbol: currency.symbol,
    budget: budgetBreakdown,
    itinerary,
    hotels: destData.hotels,
    foodSpots: destData.food,
    travelTips: destData.tips,
    packingList: destData.packing,
    emergency: destData.emergency,
  };
}
