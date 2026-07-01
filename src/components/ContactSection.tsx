import { useState, FormEvent } from 'react';
import { Phone, MapPin, Mail, MessageSquare, Send, CheckCircle, HelpCircle } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) {
      alert("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    setStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Message submit error:", error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-neutral-900 border-t border-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-amber-500 text-xs tracking-widest uppercase block mb-2">
            Locate Us easily
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Contact & Location
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-400">
            Come visit us in Liaquatabad for hot live coal dining, or reach out online for party orders and general feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Methods / Map */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-neutral-950 border border-neutral-850 p-6 sm:p-8 rounded-3xl space-y-6">
              <h3 className="font-serif text-xl font-bold text-white mb-2">Branch Head Office</h3>
              
              <ul className="space-y-4.5 text-sm text-gray-400">
                <li className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-amber-500 mt-1 shrink-0" />
                  <div>
                    <span className="block font-bold text-white mb-0.5 text-xs uppercase tracking-wide font-mono">Location Address</span>
                    <span className="text-xs text-gray-400 leading-relaxed">
                      Shop # No 51/1 C-1 Area, opposite Sapna Beauty Parlour, Liaquatabad # 2, Karachi, Pakistan.
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-amber-500 mt-1 shrink-0" />
                  <div>
                    <span className="block font-bold text-white mb-0.5 text-xs uppercase tracking-wide font-mono">Customer Hotline</span>
                    <a href="tel:03459379070" className="text-sm font-semibold text-white hover:text-amber-500 transition-colors block">
                      0345-9379070
                    </a>
                    <a href="tel:03172327790" className="text-sm font-semibold text-white hover:text-amber-500 transition-colors block">
                      0317-2327790
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-amber-500 mt-1 shrink-0" />
                  <div>
                    <span className="block font-bold text-white mb-0.5 text-xs uppercase tracking-wide font-mono">Email Address</span>
                    <a href="mailto:ubaidfastfood@gmail.com" className="text-sm text-white hover:text-amber-500 transition-colors">
                      ubaidfastfood@gmail.com
                    </a>
                  </div>
                </li>
              </ul>

              <div className="flex gap-2.5 pt-4 border-t border-neutral-900">
                <a
                  href="https://wa.me/923459379070"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Embedded Google Map centered on Liaquatabad, Karachi */}
            <div className="rounded-3xl overflow-hidden border border-neutral-850 h-64 sm:h-72 w-full shadow-lg relative bg-neutral-950">
              <iframe
                title="Ubaid Fast Food Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.508581720816!2d67.03754291129202!3d24.914757342939886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f1b53e7f4c3%3A0xc6cb525ca86fd6fa!2sLiaquatabad%20%232%2C%20Liaquatabad%20Town%2C%20Karachi!5e0!3m2!1sen!2spk!4v1711928000000!5m2!1sen!2spk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Feedback / Form */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-850 p-6 sm:p-10 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">Send Us a Message</h3>
              <p className="text-xs text-gray-500 mb-6">
                Have a question about our menu, delivery areas, or want to host a birthday party? Fill out the form and our representative will reply promptly.
              </p>

              {status === 'success' && (
                <div className="bg-green-950/20 border border-green-500/30 rounded-2xl p-6 text-center space-y-3 mb-6 animate-fade-in">
                  <CheckCircle className="w-10 h-10 text-green-500 mx-auto" />
                  <h4 className="font-serif text-lg font-bold text-white">Message Dispatched!</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                    Thank you for writing to us. Your feedback or question has been successfully delivered. Our manager will connect with you shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-4 py-2 bg-neutral-900 border border-neutral-800 text-white rounded-lg text-xs font-bold hover:border-neutral-700 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              )}

              {status === 'idle' && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-400 mb-1 font-medium">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Muhammad Ali"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-xs font-medium transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-400 mb-1 font-medium">WhatsApp / Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="03459379070"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-xs font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1 font-medium">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="ali@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-xs font-medium transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1 font-medium">Message Body *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your suggestions, questions, or wedding/catering request details here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40 text-xs font-medium transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-red-950/20 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-55"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {loading ? 'Sending Message...' : 'Send Message Now'}
                  </button>
                </form>
              )}
            </div>

            <div className="pt-4 border-t border-neutral-900 mt-6 flex justify-between items-center text-[10px] text-gray-600 font-mono">
              <span>* Healthy, Hygienic & Fresh Foods</span>
              <span>Karachi, PK</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
