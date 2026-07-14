import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, MessageSquare, 
  Calendar, ShieldCheck, CheckCircle2, ChevronRight, HelpCircle 
} from 'lucide-react';

interface ContactSectionProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
  selectedDivisionForContact: string;
}

export default function ContactSection({
  lang,
  theme,
  selectedDivisionForContact,
}: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'General Inquiry',
    message: '',
    date: '',
    time: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sync selected division from Divisions card clicked "Inquire Now"
  useEffect(() => {
    if (selectedDivisionForContact) {
      setFormData((prev) => ({
        ...prev,
        division: selectedDivisionForContact,
      }));
    }
  }, [selectedDivisionForContact]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMsg(data.message);
        setFormData({
          name: '',
          email: '',
          phone: '',
          division: 'General Inquiry',
          message: '',
          date: '',
          time: '',
        });
      } else {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error. Our server desk is currently offline.');
    } finally {
      setLoading(false);
    }
  };

  const businessOptions = [
    'General Inquiry',
    'Tours & Travel',
    'Wedding Dresses',
    'Garments & Boutique',
    'Ready-made Fancy Clothes',
    'Real Estate',
    'Unilever Products',
    'Patanjali Products',
    'Dry Fruits',
    'Jyotishi Services',
    'Panchang Calendar Consultation',
    'Grains & Rice Trading',
    'Rental Services',
  ];

  return (
    <section 
      id="contact" 
      className={`py-24 relative overflow-hidden ${
        theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-[#f1f5f9] text-slate-900'
      }`}
    >
      {/* Decorative Blur */}
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 mb-4 tracking-widest uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{lang === 'EN' ? 'Integrated Contact Portal' : 'सम्पर्क र बुकिङ केन्द्र'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase">
            {lang === 'EN' ? 'Initiate Consultation' : 'सम्पर्क र अपोइन्टमेन्ट'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-650'}`}>
            {lang === 'EN'
              ? 'Secure travel tickets, custom boutique fitting times, land site visits, or holistic astro-readings by coordinating with our executive desks.'
              : 'हवाई टिकट खरिद, दुलही पोशाक फिटिङ, जग्गा अवलोकन र ज्योतिषीय कुण्डली परामर्शका लागि अहिले नै आफ्नो समय बुक गर्नुहोस्।'}
          </p>
        </div>

        {/* Contact panel layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          
          {/* Column A: Contact Details Cards & Maps (5/12 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* 1. Contact Details Card */}
            <div className={`p-8 rounded-3xl border ${
              theme === 'dark' ? 'liquid-glass border-white/5' : 'liquid-glass-light border-slate-200 bg-white shadow-sm'
            }`} id="contact_details_card">
              <h3 className="text-lg font-display font-black mb-6 uppercase tracking-wider text-shimmer">
                {lang === 'EN' ? 'Headquarters' : 'मुख्य कर्पोरेट कार्यालय'}
              </h3>

              <div className="space-y-5">
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/10 text-blue-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">{lang === 'EN' ? 'Address' : 'ठेगाना'}</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200">Mahendranagar, Kanchanpur, Sudurpaschim, Nepal</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/10 text-cyan-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">{lang === 'EN' ? 'Phone Desk' : 'फोन नम्बरहरू'}</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200">+977-99-520XXX, +977-98587XXXXX</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/10 text-purple-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">{lang === 'EN' ? 'Corporate Mail' : 'इमेल'}</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200">info@antholagroup.com, contact@anthola.com</span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/10 text-emerald-400 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">{lang === 'EN' ? 'Operating Hours' : 'खुल्ने समय'}</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200">
                      {lang === 'EN' ? 'Sunday - Friday: 09:00 AM - 06:00 PM' : 'आइतबार - शुक्रबार: बिहान ०९:०० - बेलुका ०६:०० बजे सम्म'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Help Button */}
              <div className="mt-8 pt-6 border-t border-slate-800">
                <a
                  href="https://wa.me/9779858700000?text=Hello%20Anthola%20Group,%20I%20would%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/10 flex items-center justify-center space-x-2 transition-transform hover:scale-102"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{lang === 'EN' ? 'Chat Directly on WhatsApp' : 'ह्वाट्सएप मार्फत सिधै सोधपुछ'}</span>
                </a>
              </div>
            </div>

            {/* 2. Responsive Embedded Google Maps */}
            <div className={`rounded-3xl border overflow-hidden h-60 relative ${
              theme === 'dark' ? 'border-slate-800' : 'border-slate-350'
            }`} id="google_map_box">
              <iframe
                title="Anthola Group Corporate Headquarters Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112117.84666993175!2d80.1264387858607!3d28.967812984920275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a1ac119793bf0d%3A0x6b6fa3ea138548f0!2sMahendranagar%2C%20Nepal!5e0!3m2!1sen!2sus!4v1715011910294!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Column B: Contact Form Panel (7/12 cols) */}
          <div className="lg:col-span-7">
            <div className={`p-8 sm:p-10 rounded-3xl border h-full flex flex-col justify-between ${
              theme === 'dark' ? 'liquid-glass border-white/5' : 'liquid-glass-light border-slate-200 bg-white shadow-sm'
            }`} id="contact_form_panel">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-blue-500">
                  {lang === 'EN' ? 'Secure Online Submission' : 'अनलाइन बुकिङ फारम'}
                </span>

                <h3 className="text-xl sm:text-2xl font-display font-black uppercase tracking-tight mb-4">
                  {lang === 'EN' ? 'Leave a Secure Inquiry' : 'अपोइन्टमेन्ट र सन्देश पठाउनुहोस्'}
                </h3>

                {/* Inputs Row 1: Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">{lang === 'EN' ? 'Your Name' : 'तपाईंको नाम *'}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={lang === 'EN' ? 'Anil Sharma' : 'अनिल शर्मा'}
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                      }`}
                      id="contact_form_name"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">{lang === 'EN' ? 'Email Address' : 'इमेल ठेगाना *'}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="anil@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                      }`}
                      id="contact_form_email"
                    />
                  </div>
                </div>

                {/* Inputs Row 2: Phone & Division Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">{lang === 'EN' ? 'Phone Number' : 'मोबाइल नम्बर'}</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+977-98XXXXXXXX"
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                      }`}
                      id="contact_form_phone"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">{lang === 'EN' ? 'Select Vertical' : 'सम्बन्धित व्यापार शाखा'}</label>
                    <select
                      name="division"
                      value={formData.division}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-slate-200'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                      id="contact_form_division"
                    >
                      {businessOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Inputs Row 3: Appointment Date & Time (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-300 mb-1.5">
                      {lang === 'EN' ? 'Appointment Date (Optional)' : 'अपोइन्टमेन्ट मिति (ऐच्छिक)'}
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-200'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                      id="contact_form_date"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-300 mb-1.5">
                      {lang === 'EN' ? 'Preferred Time (Optional)' : 'अपोइन्टमेन्ट समय (ऐच्छिक)'}
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-200'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                      id="contact_form_time"
                    />
                  </div>
                </div>

                {/* Textarea: Message */}
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">{lang === 'EN' ? 'Inquiry Description' : 'सोधपुछ विवरण / सन्देश *'}</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={lang === 'EN' ? 'Provide flight schedules, wedding dates, or plot requirements...' : 'हवाई टिकटको मिति, विहेको पहिरन साइज वा घरजग्गाको बजेट खुलाउनुहोस्...'}
                    className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                    }`}
                    id="contact_form_message"
                  />
                </div>

                {/* Action feedback notifications */}
                {successMsg && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-2 shrink-0 animate-bounce" />
                    <span>{successMsg}</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs">
                    {errorMsg}
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:from-slate-800 disabled:to-slate-900 text-white font-sans font-bold text-sm rounded-xl flex items-center justify-center space-x-2 transition-all hover:scale-101 active:scale-99 shadow-lg shadow-blue-500/15"
                  id="contact_form_submit_btn"
                >
                  {loading ? (
                    <span className="animate-spin text-xs">Processing...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{lang === 'EN' ? 'Secure Inquiry Desk' : 'सुरक्षित रूपमा सन्देश पठाउनुहोस्'}</span>
                    </>
                  )}
                </button>
              </form>

              {/* Security guarantee line */}
              <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest pt-4 border-t border-slate-800/10">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>{lang === 'EN' ? 'SSL Secured • Anthola Trustees Guarded' : 'गोपनीयता र सुरक्षा ग्यारेन्टी'}</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
