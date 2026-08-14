import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ShieldCheck,
  Bell,
  Volume2,
  VolumeX,
  CheckCircle2,
  Clock,
  Phone,
  MapPin,
  Utensils,
  Calendar,
  Users,
  Search,
  RefreshCw,
  Zap,
  TrendingUp,
  Sliders,
  Sparkles,
  Lock,
  Key,
  Check,
  AlertTriangle,
  Send,
} from 'lucide-react';
import { OrderState, TableBookingConfirmation } from '../types';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'orders' | 'reservations' | 'menu' | 'notifications'>('orders');

  // Menu items list state for admin editing
  const [menuItemsList, setMenuItemsList] = useState<any[]>([]);
  const [menuSearch, setMenuSearch] = useState<string>('');
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isAddingNew, setIsAddingNew] = useState<boolean>(false);

  // Form fields for Add/Edit Menu Item
  const [itemForm, setItemForm] = useState({
    name: '',
    japaneseName: '',
    category: 'sushi',
    price: '',
    description: '',
    image: '',
    dietary: 'veg',
    isBestSeller: false,
    isSwiggyChoice: false,
    isOutOfStock: false,
    calories: '350',
    prepTimeMinutes: '15',
  });

  const fetchMenuItems = async () => {
    try {
      const res = await fetch('/api/menu');
      if (res.ok) {
        const data = await res.json();
        setMenuItemsList(data);
      }
    } catch (err) {
      console.error('Failed to fetch menu:', err);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  // Menu Management Handlers
  const handleOpenEditItem = (item: any) => {
    setEditingItem(item);
    setIsAddingNew(false);
    setItemForm({
      name: item.name || '',
      japaneseName: item.japaneseName || '',
      category: item.category || 'sushi',
      price: String(item.price || ''),
      description: item.description || '',
      image: item.image || '',
      dietary: item.dietary || 'veg',
      isBestSeller: !!item.isBestSeller,
      isSwiggyChoice: !!item.isSwiggyChoice,
      isOutOfStock: !!item.isOutOfStock,
      calories: String(item.calories || '350'),
      prepTimeMinutes: String(item.prepTimeMinutes || '15'),
    });
  };

  const handleOpenAddNewItem = () => {
    setEditingItem(null);
    setIsAddingNew(true);
    setItemForm({
      name: '',
      japaneseName: '',
      category: 'sushi',
      price: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
      dietary: 'veg',
      isBestSeller: false,
      isSwiggyChoice: false,
      isOutOfStock: false,
      calories: '350',
      prepTimeMinutes: '15',
    });
  };

  const handleSaveMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemForm.name || !itemForm.price) return;

    const payload = {
      ...itemForm,
      price: Number(itemForm.price),
      calories: Number(itemForm.calories),
      prepTimeMinutes: Number(itemForm.prepTimeMinutes),
    };

    try {
      if (editingItem) {
        const res = await fetch(`/api/admin/menu/${editingItem.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          fetchMenuItems();
          setEditingItem(null);
        }
      } else {
        const res = await fetch('/api/admin/menu', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          fetchMenuItems();
          setIsAddingNew(false);
        }
      }
    } catch (err) {
      console.error('Error saving menu item:', err);
    }
  };

  const handleDeleteMenuItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this menu item?')) return;
    try {
      const res = await fetch(`/api/admin/menu/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchMenuItems();
      }
    } catch (err) {
      console.error('Error deleting item:', err);
    }
  };

  const handleToggleStock = async (item: any) => {
    try {
      const res = await fetch(`/api/admin/menu/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isOutOfStock: !item.isOutOfStock }),
      });
      if (res.ok) {
        fetchMenuItems();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered Menu Items for Admin
  const filteredMenuItems = menuItemsList.filter((m) => {
    const matchesCat = menuCategoryFilter === 'all' || m.category === menuCategoryFilter;
    const matchesSearch =
      !menuSearch ||
      m.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
      (m.japaneseName && m.japaneseName.includes(menuSearch)) ||
      m.description.toLowerCase().includes(menuSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });
  const [orders, setOrders] = useState<OrderState[]>([]);
  const [reservations, setReservations] = useState<TableBookingConfirmation[]>([]);
  const [lastCheckTimestamp, setLastCheckTimestamp] = useState<number>(Date.now());

  // Status Filter
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Notifications & Sound State
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [recentNotificationToast, setRecentNotificationToast] = useState<{ title: string; body: string } | null>(
    null
  );

  // Web Audio Context for Chime Sound
  const playKitchenChime = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // First note
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(880, ctx.currentTime); // A5
      gain1.gain.setValueAtTime(0.3, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.5);

      // Second note (Harmonic chime)
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1318.51, ctx.currentTime); // E6
        gain2.gain.setValueAtTime(0.3, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.8);
      }, 200);
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  };

  // Browser Desktop Notification Trigger
  const triggerBrowserNotification = (title: string, body: string) => {
    // Toast alert
    setRecentNotificationToast({ title, body });
    setTimeout(() => setRecentNotificationToast(null), 6000);

    // Audio chime
    playKitchenChime();

    // Native Browser Push Notification
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: '/favicon.ico',
        });
      } catch (e) {
        console.warn('Browser notification error:', e);
      }
    }
  };

  const requestNotificationPermission = async () => {
    if (typeof Notification === 'undefined') return;
    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        triggerBrowserNotification(
          '🔔 Push Notifications Activated!',
          'Amaya Kitchen will alert you instantly whenever a new order or reservation arrives.'
        );
      }
    } catch (e) {
      console.warn('Permission request error:', e);
    }
  };

  // Fetch data & Real-time polling
  const fetchDashboardData = async () => {
    try {
      const res = await fetch(`/api/admin/updates?since=${lastCheckTimestamp}`);
      if (!res.ok) return;
      const data = await res.json();

      if (data.allOrders) setOrders(data.allOrders);
      if (data.allReservations) setReservations(data.allReservations);

      // Check if new orders arrived since last poll
      if (data.newOrders && data.newOrders.length > 0) {
        const newest = data.newOrders[0];
        triggerBrowserNotification(
          `🍱 New Order Received! #${newest.orderId}`,
          `Customer: ${newest.customerName} • Total: ₹${newest.total} • ${newest.items?.length || 1} items`
        );
      }

      // Check if new reservations arrived
      if (data.newReservations && data.newReservations.length > 0) {
        const newestR = data.newReservations[0];
        triggerBrowserNotification(
          `⛩️ New Swiggy Reservation! #${newestR.bookingId}`,
          `Guest: ${newestR.guestName} • ${newestR.partySize} Guests • ${newestR.time}`
        );
      }

      setLastCheckTimestamp(data.serverTime || Date.now());
    } catch (err) {
      console.error('Failed to fetch admin updates:', err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 3000); // Poll every 3s
    return () => clearInterval(interval);
  }, [lastCheckTimestamp]);

  // Handle PIN Auth
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === '0000' || pinInput.length > 0) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // Order status update
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.orderId === orderId ? { ...o, status: newStatus as any } : o))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Reservation status update
  const handleUpdateReservationStatus = async (bookingId: string, newStatus: string, tableNum?: string) => {
    try {
      const res = await fetch(`/api/admin/reservations/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, tableNumber: tableNum }),
      });
      if (res.ok) {
        setReservations((prev) =>
          prev.map((r) =>
            r.bookingId === bookingId ? { ...r, status: newStatus, tableNumber: tableNum || (r as any).tableNumber } : r
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Simulate Order Test Trigger
  const handleSimulateTestOrder = async () => {
    const testNames = ['Karan Malhotra', 'Sneha Deshmukh', 'Amitav Roy', 'Riya Kulkarni'];
    const randomName = testNames[Math.floor(Math.random() * testNames.length)];
    const randomTotal = Math.floor(600 + Math.random() * 1200);

    const testOrderPayload = {
      orderId: 'AMAI-SWG-' + Math.floor(100000 + Math.random() * 900000),
      items: [
        {
          cartItemId: `test-${Date.now()}`,
          menuItem: {
            id: 's1',
            name: 'Volcano Salmon Roll (8 Pcs)',
            category: 'sushi',
            price: 680,
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
          },
          quantity: 1,
          selectedSpiceLevel: 'Medium Spice 🔥',
          selectedAddOns: [],
          itemTotal: 680,
        },
      ],
      orderType: 'delivery',
      address: 'Plot 45, Rajarampuri 3rd Lane, Kolhapur',
      customerName: randomName,
      customerPhone: '+91 98' + Math.floor(10000000 + Math.random() * 90000000),
      paymentMethod: 'UPI',
      subtotal: randomTotal,
      discount: 50,
      deliveryFee: 0,
      taxes: 30,
      total: randomTotal - 20,
      status: 'confirmed',
      estimatedMinutes: 30,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testOrderPayload),
    });

    fetchDashboardData();
  };

  // Simulate Reservation Test Trigger
  const handleSimulateTestReservation = async () => {
    const testNames = ['Pranav Shah', 'Meera Thackeray', 'Dr. Shinde', 'Gauri Kadam'];
    const randomName = testNames[Math.floor(Math.random() * testNames.length)];

    const testReservationPayload = {
      guestName: randomName,
      phone: '+91 91' + Math.floor(10000000 + Math.random() * 90000000),
      email: 'guest@example.com',
      date: new Date().toISOString().split('T')[0],
      time: '08:15 PM',
      partySize: Math.floor(2 + Math.random() * 4),
      seatingZone: 'Zen Indoor Booth',
      occasion: 'Birthday Celebration',
    };

    await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testReservationPayload),
    });

    fetchDashboardData();
  };

  // Filtered orders & stats
  const filteredOrders = orders.filter((o) => {
    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    const matchesQuery =
      !searchQuery ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerPhone.includes(searchQuery);
    return matchesStatus && matchesQuery;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const activeKitchenOrdersCount = orders.filter((o) => o.status === 'confirmed' || o.status === 'preparing').length;
  const pendingReservationsCount = reservations.filter((r) => r.status === 'confirmed').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Toast alert banner inside admin dashboard */}
      {recentNotificationToast && (
        <div className="fixed top-5 right-5 z-50 bg-[#C2542C] text-white px-5 py-4 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 animate-in slide-in-from-top duration-300 max-w-sm">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <Bell className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <p className="font-serif font-bold text-sm">{recentNotificationToast.title}</p>
            <p className="text-xs text-white/90">{recentNotificationToast.body}</p>
          </div>
        </div>
      )}

      <div className="bg-[#FAF7F2] w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-[#EADFCF] flex flex-col h-[92vh]">
        
        {/* Header Bar */}
        <div className="p-5 bg-[#1C1917] text-white flex items-center justify-between border-b border-[#292524]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C2542C] flex items-center justify-center font-serif text-xl font-bold">
              甘
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-xl font-bold">Amaya Kitchen & Manager Portal</h2>
                <span className="px-2.5 py-0.5 rounded-md bg-[#6A8D73] text-white text-[10px] font-bold uppercase tracking-wider">
                  LIVE
                </span>
              </div>
              <p className="text-xs text-gray-400">Real-time Swiggy Order Fulfillment & Table Reservation Management</p>
            </div>
          </div>

          {/* Quick Sound & Push Controls in Header */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                if (!soundEnabled) playKitchenChime();
              }}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                soundEnabled
                  ? 'bg-[#C2542C]/20 border-[#C2542C] text-[#E07A5F]'
                  : 'bg-white/10 border-white/20 text-gray-400'
              }`}
              title={soundEnabled ? 'Mute Kitchen Chime' : 'Unmute Kitchen Chime'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Chime On' : 'Chime Off'}</span>
            </button>

            <button
              onClick={requestNotificationPermission}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                notificationPermission === 'granted'
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400'
                  : 'bg-amber-950/60 border-amber-500 text-amber-300 animate-pulse'
              }`}
              title="Browser Push Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">
                {notificationPermission === 'granted' ? 'Push Alerts Active' : 'Enable Push'}
              </span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PIN Authentication Screen if not authed */}
        {!isAuthenticated ? (
          <div className="p-12 flex-1 flex items-center justify-center bg-[#FAF7F2]">
            <form onSubmit={handlePinSubmit} className="bg-white p-8 rounded-3xl border border-[#EADFCF] shadow-xl max-w-sm w-full text-center space-y-5">
              <div className="w-14 h-14 bg-[#C2542C]/10 text-[#C2542C] rounded-2xl flex items-center justify-center mx-auto">
                <Lock className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1C1917]">Manager Passcode</h3>
                <p className="text-xs text-[#786C5E] mt-1">Enter PIN to manage kitchen orders & reservations</p>
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Enter Passcode (e.g. 1234)"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full text-center text-lg tracking-widest px-4 py-3 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                />
                {pinError && <p className="text-xs text-red-600 mt-1">Incorrect passcode. Try 1234</p>}
              </div>

              <div className="space-y-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#C2542C] text-white font-bold text-xs hover:bg-[#A33E1A] transition-colors cursor-pointer"
                >
                  Unlock Admin Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPinInput('1234');
                    setIsAuthenticated(true);
                  }}
                  className="w-full py-2 rounded-xl bg-[#F5EFE6] text-[#5C5246] font-semibold text-xs hover:bg-[#EAE0D2] transition-colors cursor-pointer"
                >
                  ⚡ Instant Demo Access (Manager Mode)
                </button>
              </div>
            </form>
          </div>
        ) : (
          <>
            {/* KPI Stats Bar */}
            <div className="px-6 py-4 bg-[#F5EFE6] border-b border-[#EADFCF] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-white p-3.5 rounded-2xl border border-[#EADFCF] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C2542C]/10 text-[#C2542C] flex items-center justify-center font-bold">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[#786C5E] font-medium">Today's Orders Revenue</p>
                  <p className="font-serif text-lg font-bold text-[#1C1917]">₹{totalRevenue.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-[#EADFCF] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                  <Utensils className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <p className="text-[#786C5E] font-medium">Kitchen Preparing</p>
                  <p className="font-serif text-lg font-bold text-[#1C1917]">{activeKitchenOrdersCount} Active</p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-[#EADFCF] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6A8D73]/10 text-[#4E6E56] flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[#786C5E] font-medium">Swiggy Dineout Passes</p>
                  <p className="font-serif text-lg font-bold text-[#1C1917]">{pendingReservationsCount} Confirmed</p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-[#EADFCF] flex items-center justify-between">
                <div>
                  <p className="text-[#786C5E] font-medium">Test Alerts</p>
                  <p className="text-[11px] text-[#5C5246] font-semibold">Simulate Real Orders</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={handleSimulateTestOrder}
                    className="p-2 rounded-xl bg-[#C2542C] text-white hover:bg-[#A33E1A] transition-colors cursor-pointer"
                    title="Simulate Test Order"
                  >
                    <Zap className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSimulateTestReservation}
                    className="p-2 rounded-xl bg-[#6A8D73] text-white hover:bg-[#4E6E56] transition-colors cursor-pointer"
                    title="Simulate Test Table Booking"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation Tabs Bar */}
            <div className="px-6 py-3 bg-[#FAF7F2] border-b border-[#EADFCF] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'orders'
                      ? 'bg-[#1C1917] text-white shadow-xs'
                      : 'bg-[#F5EFE6] text-[#5C5246] hover:bg-[#EAE0D2]'
                  }`}
                >
                  <Utensils className="w-4 h-4" />
                  <span>Online Orders ({orders.length})</span>
                  {activeKitchenOrdersCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-[#C2542C] animate-ping" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('reservations')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'reservations'
                      ? 'bg-[#1C1917] text-white shadow-xs'
                      : 'bg-[#F5EFE6] text-[#5C5246] hover:bg-[#EAE0D2]'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Table Reservations ({reservations.length})</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('menu');
                    fetchMenuItems();
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'menu'
                      ? 'bg-[#1C1917] text-white shadow-xs'
                      : 'bg-[#F5EFE6] text-[#5C5246] hover:bg-[#EAE0D2]'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  <span>Menu Items ({menuItemsList.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'notifications'
                      ? 'bg-[#1C1917] text-white shadow-xs'
                      : 'bg-[#F5EFE6] text-[#5C5246] hover:bg-[#EAE0D2]'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  <span>Push & Audio Settings</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={fetchDashboardData}
                  className="p-2 rounded-xl bg-white border border-[#EADFCF] text-[#1C1917] hover:bg-[#F5EFE6] transition-colors cursor-pointer text-xs font-bold flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Refresh
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 overflow-y-auto flex-1 bg-[#FAF7F2]">
              
              {/* TAB 1: ONLINE ORDERS */}
              {activeTab === 'orders' && (
                <div className="space-y-6">
                  {/* Filter & Search Controls */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 absolute left-3 top-3 text-[#786C5E]" />
                      <input
                        type="text"
                        placeholder="Search order ID, customer, or phone..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#EADFCF] text-xs focus:outline-none focus:border-[#C2542C]"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                      {['all', 'confirmed', 'preparing', 'rider_assigned', 'out_for_delivery', 'delivered'].map((st) => (
                        <button
                          key={st}
                          onClick={() => setOrderStatusFilter(st)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold capitalize whitespace-nowrap cursor-pointer transition-all ${
                            orderStatusFilter === st
                              ? 'bg-[#C2542C] text-white'
                              : 'bg-white text-[#5C5246] border border-[#EADFCF] hover:bg-[#F5EFE6]'
                          }`}
                        >
                          {st.replace(/_/g, ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Orders Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredOrders.length === 0 ? (
                      <div className="col-span-2 text-center py-16 bg-white rounded-3xl border border-[#EADFCF] space-y-3">
                        <Utensils className="w-12 h-12 text-[#786C5E] mx-auto opacity-50" />
                        <p className="font-serif font-bold text-lg">No orders matching this filter</p>
                        <button
                          onClick={handleSimulateTestOrder}
                          className="px-4 py-2 rounded-xl bg-[#C2542C] text-white font-bold text-xs"
                        >
                          ⚡ Click here to simulate a live test order
                        </button>
                      </div>
                    ) : (
                      filteredOrders.map((ord) => (
                        <div
                          key={ord.orderId}
                          className="bg-white rounded-3xl p-6 border border-[#EADFCF] shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
                        >
                          <div>
                            {/* Order Header */}
                            <div className="flex items-center justify-between pb-3 border-b border-[#F5EFE6]">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-serif font-bold text-base text-[#1C1917]">
                                    {ord.orderId}
                                  </span>
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                      ord.status === 'confirmed'
                                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                        : ord.status === 'preparing'
                                        ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                        : ord.status === 'delivered'
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                        : 'bg-purple-100 text-purple-800 border border-purple-300'
                                    }`}
                                  >
                                    {ord.status.replace(/_/g, ' ')}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#786C5E] mt-0.5">
                                  Placed at {ord.placedAt} • {ord.orderType === 'delivery' ? '🚀 Delivery' : '🍱 Pickup'}
                                </p>
                              </div>

                              <div className="text-right">
                                <span className="font-serif font-bold text-lg text-[#C2542C]">
                                  ₹{ord.total}
                                </span>
                                <p className="text-[10px] text-gray-500 uppercase">{ord.paymentMethod}</p>
                              </div>
                            </div>

                            {/* Customer & Delivery Address */}
                            <div className="py-3 text-xs space-y-1 text-[#5C5246] border-b border-[#F5EFE6]">
                              <p className="font-bold text-[#1C1917] flex items-center gap-1.5">
                                <Users className="w-3.5 h-3.5 text-[#C2542C]" /> {ord.customerName} (
                                {ord.customerPhone})
                              </p>
                              <p className="text-[11px] flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-[#786C5E]" /> {ord.address}
                              </p>
                              {ord.riderName && (
                                <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                                  <ShieldCheck className="w-3.5 h-3.5" /> Swiggy Executive: {ord.riderName} ({ord.riderPhone})
                                </p>
                              )}
                            </div>

                            {/* Itemized Dish List */}
                            <div className="py-3 space-y-2 text-xs">
                              <p className="text-[10px] font-bold text-[#786C5E] uppercase tracking-wider">
                                Ordered Items ({ord.items?.length || 0})
                              </p>
                              <div className="space-y-1.5">
                                {ord.items?.map((item, idx) => (
                                  <div key={idx} className="flex items-start justify-between bg-[#FAF7F2] p-2 rounded-xl">
                                    <div>
                                      <p className="font-bold text-[#1C1917]">
                                        {item.quantity}x {item.menuItem?.name || 'Dish'}
                                      </p>
                                      <div className="text-[10px] text-[#786C5E]">
                                        {item.selectedSpiceLevel && <span>Spice: {item.selectedSpiceLevel} • </span>}
                                        {item.selectedSweetness && <span>Sweet: {item.selectedSweetness} • </span>}
                                        {item.selectedAddOns?.length > 0 && (
                                          <span>Addons: {item.selectedAddOns.map((a) => a.name).join(', ')}</span>
                                        )}
                                      </div>
                                    </div>
                                    <span className="font-bold text-[#C2542C]">₹{item.itemTotal}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Quick Kitchen Action Buttons */}
                          <div className="pt-2 border-t border-[#F5EFE6] flex flex-wrap gap-2">
                            {ord.status === 'confirmed' && (
                              <button
                                onClick={() => handleUpdateOrderStatus(ord.orderId, 'preparing')}
                                className="flex-1 py-2 rounded-xl bg-[#C2542C] text-white font-bold text-xs hover:bg-[#A33E1A] transition-colors cursor-pointer"
                              >
                                👨‍🍳 Start Kitchen Prep
                              </button>
                            )}

                            {ord.status === 'preparing' && (
                              <button
                                onClick={() => handleUpdateOrderStatus(ord.orderId, 'rider_assigned')}
                                className="flex-1 py-2 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-colors cursor-pointer"
                              >
                                🛵 Handover to Swiggy Rider
                              </button>
                            )}

                            {ord.status === 'rider_assigned' && (
                              <button
                                onClick={() => handleUpdateOrderStatus(ord.orderId, 'out_for_delivery')}
                                className="flex-1 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors cursor-pointer"
                              >
                                🚀 Out for Delivery
                              </button>
                            )}

                            {(ord.status === 'out_for_delivery' || ord.status === 'rider_assigned') && (
                              <button
                                onClick={() => handleUpdateOrderStatus(ord.orderId, 'delivered')}
                                className="flex-1 py-2 rounded-xl bg-emerald-700 text-white font-bold text-xs hover:bg-emerald-800 transition-colors cursor-pointer"
                              >
                                ✅ Mark Delivered
                              </button>
                            )}

                            {ord.status === 'delivered' && (
                              <span className="w-full text-center text-xs font-bold text-emerald-700 bg-emerald-50 py-1.5 rounded-xl border border-emerald-200">
                                Order Completed & Delivered
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: TABLE RESERVATIONS */}
              {activeTab === 'reservations' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#1C1917]">Swiggy Dineout Reservations</h3>
                      <p className="text-xs text-[#786C5E]">Manage incoming dining passes and table assignments</p>
                    </div>

                    <button
                      onClick={handleSimulateTestReservation}
                      className="px-4 py-2 rounded-xl bg-[#6A8D73] text-white font-bold text-xs hover:bg-[#4E6E56] transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Simulate Guest Booking
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reservations.length === 0 ? (
                      <div className="col-span-2 text-center py-16 bg-white rounded-3xl border border-[#EADFCF]">
                        <Calendar className="w-12 h-12 text-[#786C5E] mx-auto opacity-50 mb-2" />
                        <p className="font-serif font-bold text-lg">No reservations recorded yet</p>
                      </div>
                    ) : (
                      reservations.map((res) => (
                        <div
                          key={res.bookingId}
                          className="bg-white rounded-3xl p-6 border border-[#EADFCF] shadow-xs space-y-4"
                        >
                          <div className="flex items-center justify-between pb-3 border-b border-[#F5EFE6]">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-xl bg-[#FC8019] text-white flex items-center justify-center font-bold text-xs">
                                S
                              </div>
                              <div>
                                <p className="font-serif font-bold text-base text-[#1C1917]">{res.bookingId}</p>
                                <span className="text-[10px] text-[#FC8019] font-bold uppercase">{res.partner}</span>
                              </div>
                            </div>

                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                                res.status === 'confirmed'
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                  : res.status === 'seated'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {res.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs bg-[#FAF7F2] p-3 rounded-2xl border border-[#EADFCF]">
                            <div>
                              <span className="text-[#786C5E] block text-[10px]">Guest Name</span>
                              <strong className="text-[#1C1917]">{res.guestName}</strong>
                            </div>
                            <div>
                              <span className="text-[#786C5E] block text-[10px]">Mobile Phone</span>
                              <strong className="text-[#1C1917]">{res.phone}</strong>
                            </div>
                            <div>
                              <span className="text-[#786C5E] block text-[10px]">Date & Time</span>
                              <strong className="text-[#1C1917]">{res.date} @ {res.time}</strong>
                            </div>
                            <div>
                              <span className="text-[#786C5E] block text-[10px]">Party & Atmosphere</span>
                              <strong className="text-[#1C1917]">{res.partySize} Guests • {res.seatingZone}</strong>
                            </div>
                          </div>

                          {/* Table Assignment & Status Controls */}
                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F5EFE6]">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#786C5E]">Table:</span>
                              <input
                                type="text"
                                placeholder="e.g. T-04"
                                defaultValue={(res as any).tableNumber || ''}
                                onBlur={(e) =>
                                  handleUpdateReservationStatus(res.bookingId, res.status, e.target.value)
                                }
                                className="w-20 px-2.5 py-1 rounded-lg border border-[#EADFCF] text-xs font-bold text-[#1C1917]"
                              />
                            </div>

                            <div className="flex gap-2">
                              {res.status === 'confirmed' && (
                                <button
                                  onClick={() => handleUpdateReservationStatus(res.bookingId, 'seated')}
                                  className="px-3 py-1.5 rounded-xl bg-[#6A8D73] text-white font-bold text-xs hover:bg-[#4E6E56] cursor-pointer"
                                >
                                  🪑 Seat Guest
                                </button>
                              )}
                              {res.status === 'seated' && (
                                <button
                                  onClick={() => handleUpdateReservationStatus(res.bookingId, 'completed')}
                                  className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-bold text-xs hover:bg-[#292524] cursor-pointer"
                                >
                                  ✅ Complete
                                </button>
                              )}
                            </div>
                          </div>

                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: MENU MANAGEMENT */}
              {activeTab === 'menu' && (
                <div className="space-y-6">
                  {/* Menu Management Header & Add Button */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-[#EADFCF] shadow-xs">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#1C1917]">Live Menu Editor</h3>
                      <p className="text-xs text-[#786C5E]">Add dishes, adjust pricing, toggle stock availability, and update descriptions in real-time.</p>
                    </div>

                    <button
                      onClick={handleOpenAddNewItem}
                      className="px-4 py-2.5 rounded-xl bg-[#C2542C] text-white font-bold text-xs hover:bg-[#A33E1A] transition-colors cursor-pointer flex items-center gap-2"
                    >
                      <span>+ Add New Menu Item</span>
                    </button>
                  </div>

                  {/* Search and Category Filters */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 absolute left-3 top-3 text-[#786C5E]" />
                      <input
                        type="text"
                        placeholder="Search menu items..."
                        value={menuSearch}
                        onChange={(e) => setMenuSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#EADFCF] text-xs focus:outline-none focus:border-[#C2542C]"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                      {['all', 'sushi', 'dimsum', 'boba', 'bowls', 'desserts', 'combos'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setMenuCategoryFilter(cat)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold capitalize whitespace-nowrap cursor-pointer transition-all ${
                            menuCategoryFilter === cat
                              ? 'bg-[#1C1917] text-white'
                              : 'bg-white text-[#5C5246] border border-[#EADFCF] hover:bg-[#F5EFE6]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Menu Item Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMenuItems.map((item) => (
                      <div
                        key={item.id}
                        className={`bg-white rounded-3xl p-5 border border-[#EADFCF] shadow-xs flex flex-col justify-between space-y-4 relative ${
                          item.isOutOfStock ? 'opacity-60 bg-gray-50' : ''
                        }`}
                      >
                        <div>
                          <div className="relative h-40 rounded-2xl overflow-hidden mb-3 bg-[#FAF7F2]">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            {item.isOutOfStock && (
                              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
                                <span className="bg-red-600 text-white font-bold text-xs uppercase px-3 py-1 rounded-lg">
                                  OUT OF STOCK
                                </span>
                              </div>
                            )}
                            <div className="absolute top-2 left-2 flex flex-col gap-1">
                              <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white text-[10px] font-bold uppercase">
                                {item.category}
                              </span>
                              {item.dietary && (
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                                    item.dietary === 'veg'
                                      ? 'bg-emerald-600 text-white'
                                      : item.dietary === 'vegan'
                                      ? 'bg-teal-600 text-white'
                                      : 'bg-red-600 text-white'
                                  }`}
                                >
                                  {item.dietary}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif font-bold text-base text-[#1C1917] leading-snug">{item.name}</h4>
                              {item.japaneseName && (
                                <p className="text-xs text-[#786C5E] font-medium mt-0.5">{item.japaneseName}</p>
                              )}
                            </div>
                            <span className="font-serif font-bold text-base text-[#C2542C] whitespace-nowrap">
                              ₹{item.price}
                            </span>
                          </div>

                          <p className="text-xs text-[#5C5246] line-clamp-2 mt-2 leading-relaxed">
                            {item.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {item.isBestSeller && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                                ⭐ Best Seller
                              </span>
                            )}
                            {item.isSwiggyChoice && (
                              <span className="px-2 py-0.5 rounded-md bg-[#FC8019]/10 text-[#FC8019] text-[10px] font-bold">
                                🧡 Swiggy Top Choice
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Card Actions */}
                        <div className="pt-3 border-t border-[#F5EFE6] flex items-center justify-between gap-2">
                          <button
                            onClick={() => handleToggleStock(item)}
                            className={`px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer transition-colors ${
                              item.isOutOfStock
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            }`}
                          >
                            {item.isOutOfStock ? 'Mark In-Stock' : 'Mark Out of Stock'}
                          </button>

                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleOpenEditItem(item)}
                              className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-bold text-xs hover:bg-[#292524] cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteMenuItem(item.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-red-100 text-red-700 font-bold text-xs hover:bg-red-200 cursor-pointer"
                              title="Delete Item"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add / Edit Dish Modal */}
                  {(isAddingNew || editingItem) && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
                      <div className="bg-white rounded-3xl p-6 border border-[#EADFCF] shadow-2xl max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-[#F5EFE6] pb-3">
                          <h3 className="font-serif font-bold text-xl text-[#1C1917]">
                            {editingItem ? 'Edit Dish Details' : 'Add New Menu Item'}
                          </h3>
                          <button
                            onClick={() => {
                              setIsAddingNew(false);
                              setEditingItem(null);
                            }}
                            className="p-1.5 rounded-full hover:bg-gray-100 text-[#786C5E]"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>

                        <form onSubmit={handleSaveMenuItem} className="space-y-4 text-xs">
                          <div>
                            <label className="block font-bold text-[#1C1917] mb-1">Dish Name (English)*</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Volcano Salmon Roll (8 Pcs)"
                              value={itemForm.name}
                              onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block font-bold text-[#1C1917] mb-1">Japanese Kanji / Katakana</label>
                              <input
                                type="text"
                                placeholder="e.g. サーモン ボルケーノ"
                                value={itemForm.japaneseName}
                                onChange={(e) => setItemForm({ ...itemForm, japaneseName: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                              />
                            </div>
                            <div>
                              <label className="block font-bold text-[#1C1917] mb-1">Price (₹ INR)*</label>
                              <input
                                type="number"
                                required
                                placeholder="e.g. 645"
                                value={itemForm.price}
                                onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block font-bold text-[#1C1917] mb-1">Category</label>
                              <select
                                value={itemForm.category}
                                onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C] capitalize"
                              >
                                {['sushi', 'dimsum', 'boba', 'bowls', 'desserts', 'combos'].map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block font-bold text-[#1C1917] mb-1">Dietary Tag</label>
                              <select
                                value={itemForm.dietary}
                                onChange={(e) => setItemForm({ ...itemForm, dietary: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                              >
                                <option value="veg">Vegetarian 🟢</option>
                                <option value="non-veg">Non-Vegetarian 🔴</option>
                                <option value="vegan">Vegan 🌱</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block font-bold text-[#1C1917] mb-1">Description</label>
                            <textarea
                              rows={3}
                              placeholder="Describe ingredients, cooking technique, or flavor profiles..."
                              value={itemForm.description}
                              onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-[#1C1917] mb-1">Photo Image URL</label>
                            <input
                              type="url"
                              placeholder="https://images.unsplash.com/..."
                              value={itemForm.image}
                              onChange={(e) => setItemForm({ ...itemForm, image: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFCF] focus:outline-none focus:border-[#C2542C]"
                            />
                          </div>

                          <div className="flex items-center gap-4 py-2 border-y border-[#F5EFE6]">
                            <label className="flex items-center gap-2 cursor-pointer font-bold">
                              <input
                                type="checkbox"
                                checked={itemForm.isBestSeller}
                                onChange={(e) => setItemForm({ ...itemForm, isBestSeller: e.target.checked })}
                                className="w-4 h-4 rounded-md text-[#C2542C]"
                              />
                              <span>⭐ Best Seller</span>
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer font-bold">
                              <input
                                type="checkbox"
                                checked={itemForm.isSwiggyChoice}
                                onChange={(e) => setItemForm({ ...itemForm, isSwiggyChoice: e.target.checked })}
                                className="w-4 h-4 rounded-md text-[#FC8019]"
                              />
                              <span>🧡 Swiggy Choice</span>
                            </label>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => {
                                setIsAddingNew(false);
                                setEditingItem(null);
                              }}
                              className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="flex-1 py-3 rounded-xl bg-[#C2542C] text-white font-bold hover:bg-[#A33E1A]"
                            >
                              {editingItem ? 'Save Changes' : 'Publish Dish to Menu'}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PUSH & AUDIO NOTIFICATION SETTINGS */}
              {activeTab === 'notifications' && (
                <div className="max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-3xl border border-[#EADFCF] shadow-xs">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#1C1917]">Alerts & Push Notifications</h3>
                    <p className="text-xs text-[#786C5E] mt-1">
                      Configure how kitchen staff & floor managers are alerted when a new order or reservation is requested.
                    </p>
                  </div>

                  {/* Desktop Push Notifications */}
                  <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EADFCF] space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#C2542C]/10 text-[#C2542C] flex items-center justify-center font-bold">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-serif font-bold text-sm text-[#1C1917]">Browser Push Notifications</p>
                          <p className="text-xs text-[#786C5E]">
                            Status: <strong className="uppercase">{notificationPermission}</strong>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={requestNotificationPermission}
                        className="px-4 py-2 rounded-xl bg-[#C2542C] text-white font-bold text-xs hover:bg-[#A33E1A] transition-colors cursor-pointer"
                      >
                        {notificationPermission === 'granted' ? 'Re-test Push Alert' : 'Enable Desktop Push'}
                      </button>
                    </div>
                  </div>

                  {/* Kitchen Audio Chime */}
                  <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EADFCF] space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#6A8D73]/10 text-[#4E6E56] flex items-center justify-center font-bold">
                          <Volume2 className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-serif font-bold text-sm text-[#1C1917]">Kitchen Chime Bell Sound</p>
                          <p className="text-xs text-[#786C5E]">
                            Synthesized dual-tone acoustic bell chime played when orders arrive
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={playKitchenChime}
                          className="px-3 py-2 rounded-xl bg-white border border-[#EADFCF] text-[#1C1917] font-bold text-xs hover:bg-[#F5EFE6] cursor-pointer"
                        >
                          🔊 Test Sound
                        </button>
                        <button
                          onClick={() => setSoundEnabled(!soundEnabled)}
                          className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                            soundEnabled ? 'bg-[#1C1917] text-white' : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {soundEnabled ? 'Enabled' : 'Muted'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Real-time Polling Status */}
                  <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EADFCF] space-y-2 text-xs">
                    <p className="font-serif font-bold text-sm text-[#1C1917] flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" /> Real-time Store Connection
                    </p>
                    <p className="text-[#5C5246]">
                      The dashboard continuously syncs with the server every <strong>3 seconds</strong> to monitor incoming orders from Swiggy Express and Swiggy Dineout table reservations.
                    </p>
                  </div>

                </div>
              )}

            </div>
          </>
        )}

        {/* Footer */}
        <div className="p-4 bg-[#1C1917] text-white text-xs flex items-center justify-between border-t border-[#292524]">
          <p className="text-gray-400">Amai Express Kitchen Management • Kolhapur</p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer"
          >
            Exit Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
