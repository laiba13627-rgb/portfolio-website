'use client';

import { useState } from 'react';

type TabId = 'form' | 'map';

export default function Contact() {
  const [activeTab, setActiveTab] = useState<TabId>('form');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
    address: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - add your logic here
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: 'form', label: 'Contact Form' },
    { id: 'map', label: 'Map' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-24 px-6">
      <div className="max-w-3xl mx-auto py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center uppercase tracking-wide mb-2">
          Contact
        </h1>
        <div className="w-20 h-1 bg-pink-500 mx-auto mb-10" aria-hidden />

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-lg overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-white bg-purple-600/30 border-b-2 border-purple-500'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6 min-h-[400px]">
            {activeTab === 'form' && (
              <>
                <h2 className="text-xl font-bold text-white mb-6">Contact Us</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-1">
                      Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Your address"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}

            {activeTab === 'map' && (
              <div className="h-[400px] rounded-lg overflow-hidden">
                <iframe
                  title="Pakistan map (English)"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749260.23!2d69.3451!3d30.3753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07851339f%3A0x6c7a39341f4c934!2sPakistan!5e0!3m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[400px]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
