import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, LucideIcon } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";

interface ContactInfo {
  id: number;
  icon: LucideIcon;
  title: string;
  primary: string;
  secondary: string;
  gradient: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [contacts, setContacts] = useState<ContactInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // API Base URL - adjust as needed
  const API_BASE_URL = BackendUrl;

  // Fetch contact data from Django API
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/getin/all/`);
        if (!response.ok) {
          throw new Error('Failed to fetch contact data');
        }
        const data = await response.json();

        const transformedContacts = [
          {
            id: 1,
            icon: Mail,
            title: "Email Us",
            primary: data[0]?.email_address_one || "support@sltours.com",
            secondary: data[0]?.email_address_two || "help@sltours.com",
            gradient: "from-[#00A6A6] to-[#06D6A0]"
          },
          {
            id: 2,
            icon: Phone,
            title: "Call Us",
            primary: data[0]?.phone_number_one || "+94 71 234 5678",
            secondary: data[0]?.phone_number_two || "+94 77 987 6543",
            gradient: "from-[#FF6B35] to-[#FFD166]"
          },
          {
            id: 3,
            icon: MapPin,
            title: "Our Office",
            primary: data[0]?.location || "Colombo, Sri Lanka",
            secondary: "No. 25, Galle Road",
            gradient: "from-[#06D6A0] to-[#26547C]"
          },
        ];

        setContacts(transformedContacts);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch contact data';
        setError(errorMessage);
        setContacts(getStaticContacts());
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const getStaticContacts = (): ContactInfo[] => [
    {
      id: 1,
      icon: Mail,
      title: "Email Us",
      primary: "support@sltours.com",
      secondary: "help@sltours.com",
      gradient: "from-[#00A6A6] to-[#06D6A0]"
    },
    {
      id: 2,
      icon: Phone,
      title: "Call Us",
      primary: "+94 71 234 5678",
      secondary: "+94 77 987 6543",
      gradient: "from-[#FF6B35] to-[#FFD166]"
    },
    {
      id: 3,
      icon: MapPin,
      title: "Our Office",
      primary: "Colombo, Sri Lanka",
      secondary: "No. 25, Galle Road",
      gradient: "from-[#06D6A0] to-[#26547C]"
    },
  ];

  // ✅ UPDATED: handleSubmit now POSTs to Django API
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/contact/create/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,  // Send null if empty
          message: formData.message
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to send message');
      }

      const data = await response.json();
      console.log('Message sent successfully:', data);

      // Success
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);

    } catch (err) {
      console.error('Error sending message:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      console.error('Detailed error:', errorMessage);
      setSubmitStatus('error');

      // Clear error message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return (
      <section id="contact" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-pulse text-gray-400">Loading contact information...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-heading font-bold text-white mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-gray-400">
            Let's start planning your dream Sri Lankan adventure
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-4 text-center">
            <p className="text-yellow-500">
              Using default contact information. {error}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="animate-slide-up">
            <div className="glass-card rounded-3xl p-8 mb-8 border border-white/5">
              <h3 className="text-2xl font-bold font-heading text-white mb-6">
                Get In Touch
              </h3>

              <div className="space-y-6">
                {contacts.map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <div key={contact.id} className="flex items-start gap-4">
                      <div
                        className={`bg-gradient-to-br ${contact.gradient} w-12 h-12 rounded-xl flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{contact.title}</h4>
                        <p className="text-gray-400">{contact.primary}</p>
                        <p className="text-gray-400">{contact.secondary}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-lg animate-slide-up border border-white/5" style={{ animationDelay: '0.2s' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.6205088083!2d79.69541687109372!3d6.927078599999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1647095885956!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                title="Office Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 border border-white/5">
              <h3 className="text-2xl font-bold font-heading text-white mb-6">
                Send Us a Message
              </h3>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <div className="mb-6 bg-green-900/20 border border-green-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-400">Message Sent Successfully!</h4>
                      <p className="text-green-500/80 text-sm">
                        Thank you for contacting us. We'll get back to you soon!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && (
                <div className="mb-6 bg-red-900/20 border border-red-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-400">Failed to send message</h4>
                      <p className="text-red-500/80 text-sm">
                        Please try again later or contact us directly.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors disabled:bg-white/5 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors disabled:bg-white/5 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Enter your phone number (optional)"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors disabled:bg-white/5 disabled:cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Your Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors resize-none disabled:bg-white/5 disabled:cursor-not-allowed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-accent-dark disabled:bg-gray-600 text-primary px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed shadow-lg hover:shadow-accent/50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-white/10 text-center">
        <p className="text-gray-500">
          © 2024 Sri Lanka Tours. All rights reserved.
        </p>
      </footer>
    </section>
  );
}