import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client for Amai AI Concierge
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey
    ? new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

  // In-memory data stores for orders and reservations
  const orders: any[] = [
    {
      orderId: 'AMAI-SWG-849201',
      items: [
        {
          cartItemId: 'item-1',
          menuItem: {
            id: 's1',
            name: 'Volcano Salmon Roll (8 Pcs)',
            japaneseName: 'サーモン火山巻き',
            category: 'sushi',
            price: 680,
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
          },
          quantity: 1,
          selectedSpiceLevel: 'Medium Spice 🔥',
          selectedAddOns: [{ name: 'Truffle Oil Glaze', price: 60 }],
          itemTotal: 740,
        },
        {
          cartItemId: 'item-2',
          menuItem: {
            id: 'd1',
            name: 'Signature Brown Sugar Boba Milk Tea',
            category: 'boba',
            price: 260,
            image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80',
          },
          quantity: 2,
          selectedSweetness: '75% Less Sweet',
          selectedIceLevel: 'Regular Ice',
          selectedAddOns: [{ name: 'Cheese Foam Cloud', price: 40 }],
          itemTotal: 600,
        },
      ],
      orderType: 'delivery',
      address: 'Bungalow No. 12, Tarabai Park, Kolhapur',
      customerName: 'Ananya Patil',
      customerPhone: '+91 98221 12345',
      paymentMethod: 'UPI',
      subtotal: 1340,
      discount: 134,
      deliveryFee: 0,
      taxes: 67,
      total: 1273,
      status: 'preparing',
      estimatedMinutes: 25,
      placedAt: '18:42',
      timestamp: Date.now() - 600000,
      riderName: 'Rohan Shinde (Swiggy Partner)',
      riderPhone: '+91 97654 32109',
    },
    {
      orderId: 'AMAI-SWG-301928',
      items: [
        {
          cartItemId: 'item-3',
          menuItem: {
            id: 'dm1',
            name: 'Truffle Edamame & Mushroom Dumplings',
            category: 'dimsum',
            price: 480,
            image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
          },
          quantity: 1,
          selectedAddOns: [],
          itemTotal: 480,
        },
        {
          cartItemId: 'item-4',
          menuItem: {
            id: 'ds1',
            name: 'Amai Signature Basque Burnt Cheesecake',
            category: 'desserts',
            price: 380,
            image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
          },
          quantity: 1,
          selectedAddOns: [],
          itemTotal: 380,
        },
      ],
      orderType: 'pickup',
      address: 'Self Pickup: Ruikar Colony, Kolhapur',
      customerName: 'Siddharth Joshi',
      customerPhone: '+91 91234 88888',
      paymentMethod: 'Swiggy Pay',
      subtotal: 860,
      discount: 86,
      deliveryFee: 0,
      taxes: 43,
      total: 817,
      status: 'confirmed',
      estimatedMinutes: 15,
      placedAt: '18:50',
      timestamp: Date.now() - 120000,
    },
  ];

  const reservations: any[] = [
    {
      bookingId: 'AMAI-SWIGGY-773910',
      partner: 'Swiggy Dineout',
      guestName: 'Vikramaditya Kadam',
      phone: '+91 98900 11223',
      email: 'vikram@example.com',
      date: new Date().toISOString().split('T')[0],
      time: '08:00 PM',
      partySize: 4,
      seatingZone: "Chef's Omakase Counter",
      occasion: 'Anniversary',
      status: 'confirmed',
      tableNumber: 'T-04',
      cashbackBenefit: '15% Off Total Bill via Swiggy Dineout',
      qrCodeData: 'https://swiggy.com/dineout/pass/AMAI-SWIGGY-773910',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      timestamp: Date.now() - 3600000,
    },
    {
      bookingId: 'AMAI-SWIGGY-104928',
      partner: 'Swiggy Dineout',
      guestName: 'Pooja Bhosale',
      phone: '+91 97633 44556',
      email: 'pooja.b@example.com',
      date: new Date().toISOString().split('T')[0],
      time: '08:30 PM',
      partySize: 2,
      seatingZone: 'Zen Indoor Booth',
      occasion: 'Date Night',
      status: 'confirmed',
      tableNumber: 'B-02',
      cashbackBenefit: '15% Off Total Bill via Swiggy Dineout',
      qrCodeData: 'https://swiggy.com/dineout/pass/AMAI-SWIGGY-104928',
      createdAt: new Date(Date.now() - 1800000).toISOString(),
      timestamp: Date.now() - 1800000,
    },
  ];

  // In-memory data store for Menu Items
  let menuItems: any[] = [
    {
      id: 'sushi-1',
      name: 'Volcano Salmon Roll (8 Pcs)',
      japaneseName: 'サーモン ボルケーノ',
      category: 'sushi',
      price: 645,
      rating: 4.9,
      reviewCount: 320,
      description: 'Seared Atlantic salmon, spicy crab mousse, avocado, cucumber, flame-torched spicy mayo, tobiko, and unagi glaze.',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
      dietary: 'non-veg',
      isBestSeller: true,
      isSwiggyChoice: true,
      calories: 420,
      prepTimeMinutes: 15,
      isOutOfStock: false,
    },
    {
      id: 'sushi-2',
      name: 'Truffle Avocado Crispy Rice (6 Pcs)',
      japaneseName: 'トリュフ アボカド ライス',
      category: 'sushi',
      price: 525,
      rating: 4.8,
      reviewCount: 198,
      description: 'Crispy pan-fried sushi rice cakes topped with creamy hass avocado, black truffle paste, spicy microgreens, and sweet soy glaze.',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
      dietary: 'vegan',
      isBestSeller: true,
      calories: 310,
      prepTimeMinutes: 12,
      isOutOfStock: false,
    },
    {
      id: 'sushi-3',
      name: 'Dragon Tempura Crunch Roll (8 Pcs)',
      japaneseName: 'ドラゴン 天ぷら ロール',
      category: 'sushi',
      price: 595,
      rating: 4.9,
      reviewCount: 245,
      description: 'Crispy prawn tempura, cucumber, wrapped with avocado slice layer, teriyaki glaze, toasted sesame and spicy ponzu.',
      image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80',
      dietary: 'non-veg',
      isSwiggyChoice: true,
      calories: 460,
      prepTimeMinutes: 15,
      isOutOfStock: false,
    },
    {
      id: 'dimsum-1',
      name: 'Truffle Edamame & Water Chestnut Dumplings (4 Pcs)',
      japaneseName: 'トリュフ 枝豆 蒸し餃子',
      category: 'dimsum',
      price: 465,
      rating: 4.9,
      reviewCount: 410,
      description: 'Translucent crystal starch skin wrapped around crushed young edamame, water chestnut crunch, and infused black truffle aroma.',
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80',
      dietary: 'veg',
      isBestSeller: true,
      isSwiggyChoice: true,
      calories: 220,
      prepTimeMinutes: 12,
      isOutOfStock: false,
    },
    {
      id: 'dimsum-3',
      name: 'Fiery Sichuan Chilli Oil Wontons (5 Pcs)',
      japaneseName: '四川 風味 ワンタン',
      category: 'dimsum',
      price: 485,
      rating: 4.9,
      reviewCount: 312,
      description: 'Silky steamed pork & chicken wontons tossed in house-brewed garlic chilli crunch oil, toasted peanut crumb, and fresh scallions.',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80',
      dietary: 'non-veg',
      isBestSeller: true,
      calories: 340,
      prepTimeMinutes: 12,
      isOutOfStock: false,
    },
    {
      id: 'bowls-1',
      name: 'Signature Amaya Rich Tonkotsu Ramen',
      japaneseName: '特製 豚骨 ラーメン',
      category: 'bowls',
      price: 685,
      rating: 4.9,
      reviewCount: 520,
      description: '18-hour rich slow-simmered aromatic bone broth, handmade wheat ramen noodles, tender chashu pork belly, ajitsuke tamago egg, wood ear mushroom, and chilli oil.',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
      dietary: 'non-veg',
      isBestSeller: true,
      isSwiggyChoice: true,
      calories: 680,
      prepTimeMinutes: 18,
      isOutOfStock: false,
    },
    {
      id: 'boba-1',
      name: 'Signature Brown Sugar Boba Milk Tea',
      japaneseName: '黒糖 タピオカ ミルク',
      category: 'boba',
      price: 325,
      rating: 5.0,
      reviewCount: 890,
      description: 'Warm, slow-cooked tiger brown sugar boba tapioca pearls, premium Assam black tea, organic milk, and torched crème brûlée cheese foam.',
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=800&q=80',
      dietary: 'veg',
      isBestSeller: true,
      isSwiggyChoice: true,
      calories: 380,
      prepTimeMinutes: 5,
      isOutOfStock: false,
    },
    {
      id: 'boba-2',
      name: 'Matcha Pistachio Cloud Latte',
      japaneseName: '抹茶 ピスタチオ ラテ',
      category: 'boba',
      price: 365,
      rating: 4.9,
      reviewCount: 430,
      description: 'Ceremonial grade Uji Matcha from Kyoto whisked fresh, combined with oat milk, crushed pistachio drizzle, and salty cream cloud topping.',
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
      dietary: 'veg',
      isBestSeller: true,
      calories: 310,
      prepTimeMinutes: 5,
      isOutOfStock: false,
    },
    {
      id: 'dessert-1',
      name: 'Amaya Signature Basque Burnt Cheesecake',
      japaneseName: 'アマイ 特製 バスク チーズケーキ',
      category: 'desserts',
      price: 385,
      rating: 5.0,
      reviewCount: 1120,
      description: 'Famous gooey center Spanish-Japanese fusion Basque cheesecake slice with burnt caramel top crust, Kyoto matcha powder dusting, and berry coulis.',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
      dietary: 'veg',
      isBestSeller: true,
      isSwiggyChoice: true,
      calories: 420,
      prepTimeMinutes: 3,
      isOutOfStock: false,
    },
    {
      id: 'combo-1',
      name: 'Amaya Date Night Asian Feast for 2',
      japaneseName: 'アマイ デートセット (2人前)',
      category: 'combos',
      price: 1395,
      rating: 5.0,
      reviewCount: 450,
      description: 'Includes: 1 Volcano Salmon Roll (8 Pcs), 1 Truffle Edamame Dumpling Basket (4 Pcs), 2 Signature Brown Sugar Boba Teas, and 1 Amaya Basque Cheesecake Slice.',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
      dietary: 'non-veg',
      isBestSeller: true,
      isSwiggyChoice: true,
      calories: 1250,
      prepTimeMinutes: 20,
      isOutOfStock: false,
    },
  ];

  // MENU API ROUTES
  app.get('/api/menu', (req, res) => {
    res.json(menuItems);
  });

  app.post('/api/admin/menu', (req, res) => {
    const newItem = req.body;
    if (!newItem.id) {
      newItem.id = 'item-' + Date.now();
    }
    if (!newItem.image) {
      newItem.image = 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80';
    }
    newItem.rating = newItem.rating || 4.8;
    newItem.reviewCount = newItem.reviewCount || 10;
    newItem.price = Number(newItem.price) || 0;
    newItem.isOutOfStock = false;

    menuItems.unshift(newItem);
    res.json({ success: true, item: newItem });
  });

  app.patch('/api/admin/menu/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    const idx = menuItems.findIndex((m) => m.id === id);
    if (idx !== -1) {
      menuItems[idx] = { ...menuItems[idx], ...updates };
      return res.json({ success: true, item: menuItems[idx] });
    }
    res.status(404).json({ error: 'Menu item not found' });
  });

  app.delete('/api/admin/menu/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = menuItems.length;
    menuItems = menuItems.filter((m) => m.id !== id);

    if (menuItems.length < initialLength) {
      return res.json({ success: true, deletedId: id });
    }
    res.status(404).json({ error: 'Menu item not found' });
  });
  app.get('/api/admin/orders', (req, res) => {
    res.json(orders);
  });

  app.post('/api/orders', (req, res) => {
    const newOrder = req.body;
    if (!newOrder.orderId) {
      newOrder.orderId = 'AMAI-SWG-' + Math.floor(100000 + Math.random() * 900000);
    }
    newOrder.timestamp = Date.now();
    if (!newOrder.status) newOrder.status = 'confirmed';
    if (!newOrder.placedAt) {
      newOrder.placedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    orders.unshift(newOrder);
    res.json({ success: true, order: newOrder });
  });

  app.patch('/api/admin/orders/:id', (req, res) => {
    const { id } = req.params;
    const { status, riderName, riderPhone } = req.body;

    const idx = orders.findIndex((o) => o.orderId === id);
    if (idx !== -1) {
      if (status) orders[idx].status = status;
      if (riderName) orders[idx].riderName = riderName;
      if (riderPhone) orders[idx].riderPhone = riderPhone;
      return res.json({ success: true, order: orders[idx] });
    }
    res.status(404).json({ error: 'Order not found' });
  });

  // Store & Retrieve Reservations API
  app.get('/api/admin/reservations', (req, res) => {
    res.json(reservations);
  });

  app.post('/api/reservations', (req, res) => {
    const { guestName, phone, email, date, time, partySize, seatingZone, occasion, specialNotes } = req.body;
    const bookingId = 'AMAI-SWIGGY-' + Math.floor(100000 + Math.random() * 900000);
    
    const newReservation = {
      bookingId,
      partner: 'Swiggy Dineout',
      guestName,
      phone,
      email: email || '',
      date,
      time,
      partySize: Number(partySize) || 2,
      seatingZone,
      occasion: occasion || 'Casual Dining',
      specialNotes: specialNotes || '',
      status: 'confirmed',
      tableNumber: 'Unassigned',
      cashbackBenefit: '15% Off Total Bill via Swiggy Dineout',
      qrCodeData: `https://swiggy.com/dineout/pass/${bookingId}`,
      createdAt: new Date().toISOString(),
      timestamp: Date.now(),
    };

    reservations.unshift(newReservation);

    res.json({
      success: true,
      ...newReservation
    });
  });

  app.patch('/api/admin/reservations/:id', (req, res) => {
    const { id } = req.params;
    const { status, tableNumber } = req.body;

    const idx = reservations.findIndex((r) => r.bookingId === id);
    if (idx !== -1) {
      if (status) reservations[idx].status = status;
      if (tableNumber) reservations[idx].tableNumber = tableNumber;
      return res.json({ success: true, reservation: reservations[idx] });
    }
    res.status(404).json({ error: 'Reservation not found' });
  });

  // Admin Real-time Updates Endpoint (for Polling)
  app.get('/api/admin/updates', (req, res) => {
    const since = Number(req.query.since) || 0;
    const newOrders = orders.filter((o) => o.timestamp > since);
    const newReservations = reservations.filter((r) => r.timestamp > since);

    res.json({
      newOrders,
      newReservations,
      allOrders: orders,
      allReservations: reservations,
      serverTime: Date.now(),
    });
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', restaurant: 'Amai Express', swiggyPartner: true });
  });

  // AI Concierge Endpoint using Gemini API
  app.post('/api/gemini/concierge', async (req, res) => {
    try {
      const { userQuery, groupSize, preference } = req.body;

      if (!ai) {
        return res.json({
          recommendation:
            "Welcome to Amai Express! I recommend starting with our signature Volcano Salmon Roll and pairing it with a Brown Sugar Boba Milk Tea. For dessert, don't miss our famous Amai Basque Burnt Cheesecake!",
          suggestedItems: [
            'Volcano Salmon Roll',
            'Signature Brown Sugar Boba Milk',
            'Amai Signature Basque Burnt Cheesecake',
          ],
        });
      }

      const prompt = `You are the chief culinary concierge and sommelier for 'Amai Express & Experience', a high-end, aesthetic modern Japanese and Pan-Asian bistro known for gourmet sushi, dim sum, artisanal boba teas, ramen bowls, and Japanese Basque burnt cheesecakes.
User Query: "${userQuery || 'What should I order today?'}"
Party size: ${groupSize || '1-2 people'}
Preferences / Dietaries: ${preference || 'None specified'}

Provide a warm, appetizing, and friendly recommendation (2-3 short paragraphs max). Mention specific dishes from our menu:
- Sushi: Volcano Salmon Roll, Truffle Avocado Crispy Rice, Dragon Tempura Roll, Spicy Tuna Nigiri
- Dim Sum: Truffle Edamame Dumplings, Crystal Shrimp Hargao, Fiery Chilli Oil Pork Wontons, Teriyaki Chicken Bao
- Bowls & Ramen: Amai Tonkotsu Ramen, Spicy Miso Mushroom Ramen, Teriyaki Glazed Chicken Bento
- Boba & Drinks: Signature Brown Sugar Boba Milk, Taro Cream Cloud, Matcha Pistachio Latte, Yuzu Sparkling Refresher
- Desserts: Amai Signature Basque Burnt Cheesecake, Matcha Soufflé Pancakes, Japanese Strawberry Roll Cake

Return JSON format with two keys:
1) "recommendation": string (the warm response text)
2) "suggestedItems": array of strings (exact item names mentioned)`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const rawText = response.text || '';
      let parsed = { recommendation: rawText, suggestedItems: [] };
      try {
        parsed = JSON.parse(rawText);
      } catch (e) {
        parsed = {
          recommendation: rawText,
          suggestedItems: [
            'Volcano Salmon Roll',
            'Signature Brown Sugar Boba Milk',
          ],
        };
      }

      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini Concierge error:', err);
      res.status(500).json({
        error: 'Failed to generate recommendation',
        recommendation:
          'Our AI Concierge is taking a short tea break! We highly recommend trying our Volcano Salmon Roll and Amai Signature Basque Burnt Cheesecake!',
        suggestedItems: [
          'Volcano Salmon Roll',
          'Amai Signature Basque Burnt Cheesecake',
        ],
      });
    }
  });

  // Vite development middleware vs Static Production serving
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
