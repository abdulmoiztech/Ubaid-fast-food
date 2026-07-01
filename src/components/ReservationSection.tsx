import { useState, FormEvent } from 'react';
import { Calendar, Users, Clock, Phone, User, AlignLeft, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ReservationSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [specialRequest, setSpecialRequest] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [bookingId, setBookingId] = useState('');

  const guestOptions = [1, 2, 3, 4, 5, 6, 8, 10, 12];
  
  const timeOptions = [
    '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM',
    '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM', '12:00 AM', '12:30 AM',
    '01:00 AM', '01:30 AM', '02:00 AM', '02:30 AM', '03:00 AM'
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      alert("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    setStatus('idle');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, date, time, guests, specialRequest }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setBookingId(data.reservation.id);
        
        // Reset form
        setName('');
        setPhone('');
        setDate('');
        setTime('');
        setGuests(2);
        setSpecialRequest('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Booking error:", error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="reservation" className="py-24 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-amber-500 text-xs tracking-widest uppercase block mb-2">
            Fine Smoked Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Book A Table
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-400">
            Planning a family dinner, BBQ party, or birthday celebration? Pre-book your table in our cozy, ambient dining section in Liaquatabad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Reservation Details/Card */}
          <div className="lg:col-span-4 bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-850 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
              Why Book With Us?
            </h3>
            
            <div className="space-y-5 text-sm text-gray-400">
              <div className="flex gap-4.5">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-0.5">Family-Friendly Ambiance</h4>
                  <p className="text-xs text-gray-500">Perfect secure seating partitions for families with neat, customized tables.</p>
                </div>
              </div>

              <div className="flex gap-4.5">
                <div className="w-10 h-10 bg-red-600/10 border border-red-600/20 text-red-500 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-0.5">Late Night Seating</h4>
                  <p className="text-xs text-gray-500">We are open from 07:00 PM all the way until 05:00 AM, making us perfect for late-night foodies.</p>
                </div>
              </div>

              <div className="flex gap-4.5">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-0.5">Instant WhatsApp Confirm</h4>
                  <p className="text-xs text-gray-500">Get table approvals or follow-ups seamlessly through our priority customer helpline.</p>
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-850 pt-6 mt-6">
              <span className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-1">Help Desk</span>
              <a href="tel:03459379070" className="text-base font-bold text-white hover:text-amber-500 transition-colors">
                +92 345 9379070
              </a>
            </div>
          </div>

          {/* Reservation Form */}
          <div className="lg:col-span-8 bg-neutral-900 border border-neutral-850 p-6 sm:p-10 rounded-3xl relative overflow-hidden">
            
            {status === 'success' && (
              <div className="bg-green-950/25 border border-green-500/30 rounded-2xl p-6 sm:p-8 text-center space-y-4 animate-fade-in mb-6">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Reservation Submitted!</h3>
                <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
                  Your reservation request is successfully saved under Booking ID: <span className="font-mono text-amber-500 font-bold">{bookingId}</span>. 
                  We will contact you via WhatsApp or phone shortly to confirm your table.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center pt-2">
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-5 py-2.5 bg-neutral-950 border border-neutral-850 hover:border-neutral-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Book Another Table
                  </button>
                  <a
                    href={`https://wa.me/923459379070?text=Hello%20Ubaid%20Fast%20Food,%20I%20just%20made%20a%20table%20reservation%20online.%20My%20Booking%20ID%20is%20${bookingId}.%20Please%20confirm!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebd57] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-green-950/20"
                  >
                    Confirm via WhatsApp
                  </a>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="bg-red-950/25 border border-red-500/30 rounded-2xl p-6 text-center space-y-3 mb-6 animate-fade-in">
                <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
                <h4 className="font-serif text-lg font-bold text-white">Something went wrong</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  We could not process your booking. Please try again or call us directly on our hotline.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-4 py-2 bg-neutral-950 border border-neutral-850 rounded-lg text-xs font-bold text-white hover:border-neutral-700"
                >
                  Try Again
                </button>
              </div>
            )}

            {status === 'idle' && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Muhammad Ali"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-sm font-medium transition-all"
                      />
                      <User className="w-4.5 h-4.5 text-gray-600 absolute left-3.5 top-3.5" />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 03459379070"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-sm font-medium transition-all"
                      />
                      <Phone className="w-4.5 h-4.5 text-gray-600 absolute left-3.5 top-3.5" />
                    </div>
                  </div>

                  {/* Date */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Booking Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-850 rounded-xl text-white focus:outline-none focus:border-amber-500/40 text-sm font-medium transition-all"
                      />
                      <Calendar className="w-4.5 h-4.5 text-gray-600 absolute left-3.5 top-3.5" />
                    </div>
                  </div>

                  {/* Time Option */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                      Select Time Slot *
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-850 rounded-xl text-white focus:outline-none focus:border-amber-500/40 text-sm font-medium transition-all appearance-none"
                      >
                        <option value="" disabled className="text-gray-600">Choose a time...</option>
                        {timeOptions.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      <Clock className="w-4.5 h-4.5 text-gray-600 absolute left-3.5 top-3.5" />
                    </div>
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide flex items-center gap-1">
                    <Users className="w-4 h-4 text-amber-500" />
                    Number of Guests *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {guestOptions.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuests(num)}
                        className={`py-2 px-4 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                          guests === num
                            ? 'bg-gradient-to-r from-red-600 to-amber-500 border-transparent text-white scale-105 shadow-md shadow-red-950/20'
                            : 'bg-neutral-950 border-neutral-850 text-gray-400 hover:text-white'
                        }`}
                      >
                        {num} {num === 12 ? '12+' : num === 1 ? 'Person' : 'Guests'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                    Special Requests (Optional)
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      placeholder="e.g. Birthday decoration, spicy/mild food preferences, corner table requested..."
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-sm font-medium transition-all"
                    />
                    <AlignLeft className="w-4.5 h-4.5 text-gray-600 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-red-950/30 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                >
                  <Calendar className="w-4 h-4" />
                  {loading ? 'Processing Table Reservation...' : 'Confirm Table Reservation'}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
