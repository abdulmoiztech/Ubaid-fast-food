import { useState, useEffect } from 'react';
import { MenuItem, Reservation, ContactMessage } from '../types';
import { ShieldCheck, Calendar, MessageSquare, Utensils, Check, X, RefreshCw, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeTab, setActiveTab] = useState<'reservations' | 'menu' | 'messages'>('reservations');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const [resResponse, conResponse, menuResponse] = await Promise.all([
        fetch('/api/reservations'),
        fetch('/api/admin/contacts'),
        fetch('/api/menu'),
      ]);

      const [resData, conData, menuData] = await Promise.all([
        resResponse.json(),
        conResponse.json(),
        menuResponse.json(),
      ]);

      setReservations(resData);
      setContacts(conData);
      setMenuItems(menuData);
    } catch (err) {
      console.error("Error fetching admin data:", err);
      setError("Failed to load store records. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleStatusChange = async (id: string, newStatus: 'confirmed' | 'cancelled') => {
    try {
      const response = await fetch(`/api/reservations/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        setReservations(prev =>
          prev.map(res => (res.id === id ? { ...res, status: newStatus } : res))
        );
      }
    } catch (err) {
      console.error("Error updating reservation status:", err);
    }
  };

  const handleAvailabilityToggle = async (item: MenuItem) => {
    const updatedItem = { ...item, isAvailable: !item.isAvailable };
    try {
      const response = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedItem),
      });
      if (response.ok) {
        setMenuItems(prev =>
          prev.map(i => (i.id === item.id ? updatedItem : i))
        );
      }
    } catch (err) {
      console.error("Error toggling menu item availability:", err);
    }
  };

  return (
    <section id="admin-dashboard" className="py-24 bg-neutral-950 border-t border-neutral-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-red-950/40 via-neutral-900 to-amber-950/20 border border-neutral-850 p-6 sm:p-8 rounded-3xl mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-2xl">
          <div className="flex items-center space-x-4">
            <div className="bg-amber-500/10 p-3 rounded-2xl border border-amber-500/20 text-amber-500">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-white tracking-wide">Store Management Panel</h2>
              <p className="text-xs text-gray-400">View customer requests, accept reservations, and manage menu stock in real-time.</p>
            </div>
          </div>

          <button
            onClick={fetchAdminData}
            disabled={loading}
            className="px-4 py-2 bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-xs font-bold text-gray-300 hover:text-white rounded-xl transition-all flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Sync Records
          </button>
        </div>

        {error && (
          <div className="bg-red-950/25 border border-red-500/30 text-red-200 text-xs p-4 rounded-xl mb-6 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex border-b border-neutral-900 mb-8 overflow-x-auto">
          {[
            { id: 'reservations', label: 'Live Bookings', icon: Calendar, count: reservations.filter(r => r.status === 'pending').length },
            { id: 'menu', label: 'Item Availability', icon: Utensils, count: menuItems.filter(i => !i.isAvailable).length },
            { id: 'messages', label: 'Customer Enquiries', icon: MessageSquare, count: contacts.length },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3.5 px-6 font-bold text-xs tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-amber-500 text-amber-500 bg-amber-500/5'
                    : 'border-transparent text-gray-500 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span className="bg-red-600 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        {loading && (
          <div className="text-center py-24 text-gray-500 text-xs font-mono">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-3 text-amber-500" />
            Synchronizing data with database...
          </div>
        )}

        {!loading && (
          <div className="bg-neutral-900 border border-neutral-850 rounded-3xl p-6 sm:p-8 shadow-xl">
            
            {/* 1. RESERVATIONS TAB */}
            {activeTab === 'reservations' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-white">Table Booking Requests</h3>
                  <span className="text-xs text-gray-500 font-mono">Total bookings: {reservations.length}</span>
                </div>

                {reservations.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-12">No table bookings recorded yet.</p>
                ) : (
                  <div className="overflow-x-auto scrollbar-thin">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-neutral-800 text-gray-400 font-mono text-[10px] uppercase tracking-wider">
                          <th className="py-3 px-2">Customer / Contact</th>
                          <th className="py-3 px-2">Date / Slot</th>
                          <th className="py-3 px-2 text-center">Seats</th>
                          <th className="py-3 px-2">Special Request</th>
                          <th className="py-3 px-2 text-center">Status</th>
                          <th className="py-3 px-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-850 text-gray-300">
                        {reservations.map((res) => (
                          <tr key={res.id} className="hover:bg-neutral-950/45 transition-colors">
                            <td className="py-4 px-2">
                              <span className="block font-bold text-white text-sm">{res.name}</span>
                              <span className="text-gray-500 font-mono">{res.phone}</span>
                            </td>
                            <td className="py-4 px-2">
                              <span className="block font-medium text-white">{res.date}</span>
                              <span className="text-amber-500 font-mono">{res.time}</span>
                            </td>
                            <td className="py-4 px-2 text-center font-bold font-mono text-sm">{res.guests}</td>
                            <td className="py-4 px-2 max-w-xs truncate text-gray-400 italic">
                              {res.specialRequest || "None"}
                            </td>
                            <td className="py-4 px-2 text-center">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[9px] font-bold font-mono uppercase ${
                                  res.status === 'confirmed'
                                    ? 'bg-green-950/20 text-green-400 border border-green-950'
                                    : res.status === 'cancelled'
                                    ? 'bg-red-950/20 text-red-400 border border-red-950'
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                                }`}
                              >
                                {res.status}
                              </span>
                            </td>
                            <td className="py-4 px-2 text-right space-x-1.5">
                              {res.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleStatusChange(res.id, 'confirmed')}
                                    className="p-1.5 bg-green-600/10 hover:bg-green-600 text-green-500 hover:text-white rounded-lg transition-all border border-green-600/20 cursor-pointer"
                                    title="Approve Booking"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleStatusChange(res.id, 'cancelled')}
                                    className="p-1.5 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-lg transition-all border border-red-600/20 cursor-pointer"
                                    title="Reject Booking"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
                              <a
                                href={`https://wa.me/${res.phone.replace('+', '')}?text=Hello%20${encodeURIComponent(res.name)},%20this%20is%20the%20manager%20from%20Ubaid%20Fast%20Food.%20I%20am%20calling%20regarding%20your%20table%20reservation%20for%20${res.guests}%20on%20${res.date}%20at%20${res.time}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 py-1 px-2.5 bg-neutral-950 border border-neutral-800 text-[10px] rounded hover:border-amber-500 text-gray-400 hover:text-amber-500"
                              >
                                Chat
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 2. MENU TAB */}
            {activeTab === 'menu' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-white">Menu Stock Management</h3>
                  <span className="text-xs text-gray-500 font-mono">
                    Out of Stock: {menuItems.filter(i => !i.isAvailable).length} items
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {menuItems.map((item) => (
                    <div
                      key={item.id}
                      className={`p-4 border rounded-2xl flex items-center justify-between transition-all ${
                        item.isAvailable
                          ? 'bg-neutral-950 border-neutral-850'
                          : 'bg-red-950/10 border-red-950/40 opacity-70'
                      }`}
                    >
                      <div>
                        <span className="text-[9px] text-amber-500 font-mono block mb-0.5">{item.category}</span>
                        <span className="text-sm font-bold text-white block truncate max-w-[150px]">{item.name}</span>
                        <span className="text-xs text-gray-500 font-mono">Rs. {item.price}/-</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-bold font-mono ${item.isAvailable ? 'text-green-500' : 'text-red-500'}`}>
                          {item.isAvailable ? 'Active' : 'Sold Out'}
                        </span>
                        
                        {/* Custom switch */}
                        <button
                          onClick={() => handleAvailabilityToggle(item)}
                          className={`w-10 h-5 rounded-full p-0.5 transition-all relative shrink-0 cursor-pointer ${
                            item.isAvailable ? 'bg-green-600' : 'bg-gray-700'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 bg-white rounded-full shadow-md transition-all transform ${
                              item.isAvailable ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. MESSAGES TAB */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-white">Customer Enquiries</h3>
                  <span className="text-xs text-gray-500 font-mono">Total feedback: {contacts.length}</span>
                </div>

                {contacts.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-12">No customer enquiries logged yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {contacts.map((con) => (
                      <div key={con.id} className="bg-neutral-950 border border-neutral-850 p-5 rounded-2xl space-y-3 shadow-md">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-white text-sm">{con.name}</h4>
                            <p className="text-[10px] text-gray-500 font-mono">
                              Phone: {con.phone} {con.email && `| Email: ${con.email}`}
                            </p>
                          </div>
                          <span className="text-[10px] text-gray-600 font-mono">
                            {new Date(con.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <p className="text-xs text-gray-400 bg-neutral-900 border border-neutral-850 p-3 rounded-xl italic">
                          "{con.message}"
                        </p>
                        
                        <div className="flex justify-end gap-2 pt-1">
                          <a
                            href={`https://wa.me/${con.phone.replace('+', '')}?text=Hello%20${encodeURIComponent(con.name)},%20this%20is%20the%20manager%20from%20Ubaid%20Fast%20Food.%20Thank%20you%20for%20your%20message!`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-bold text-amber-500 hover:underline flex items-center gap-1"
                          >
                            Reply via WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
