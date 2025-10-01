import React, { useState, useEffect } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaUser, 
  FaPaperPlane,
  FaWhatsapp,
  FaTwitter,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaHeadset,
  FaComments,
  FaStar,
  FaCheckCircle
} from 'react-icons/fa';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactMethods = [
    {
      icon: <FaPhone className="text-2xl" />,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Mon to Fri 9am to 6pm",
      action: "Call Now",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <FaWhatsapp className="text-2xl" />,
      title: "WhatsApp",
      details: "+1 (555) 123-4567",
      description: "24/7 instant support",
      action: "Message Us",
      color: "from-green-400 to-green-500"
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Email Us",
      details: "support@medifind.ai",
      description: "We'll reply within 24 hours",
      action: "Send Email",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: "Visit Us",
      details: "123 Healthcare Ave, NY 10001",
      description: "Medical District, New York",
      action: "Get Directions",
      color: "from-red-500 to-red-600"
    }
  ];

  const supportHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM" },
    { day: "Emergency Support", hours: "24/7 Available" }
  ];

  const socialLinks = [
    { icon: <FaFacebook />, name: "Facebook", url: "#", color: "hover:text-blue-600" },
    { icon: <FaTwitter />, name: "Twitter", url: "#", color: "hover:text-blue-400" },
    { icon: <FaLinkedin />, name: "LinkedIn", url: "#", color: "hover:text-blue-700" },
    { icon: <FaInstagram />, name: "Instagram", url: "#", color: "hover:text-pink-600" }
  ];

  const faqs = [
    {
      question: "How does the AI prescription reading work?",
      answer: "Our AI uses advanced computer vision to accurately read and extract medicine information from your prescriptions with 98% accuracy."
    },
    {
      question: "Is my medical information secure?",
      answer: "Yes, we use enterprise-grade encryption and comply with all healthcare privacy regulations to protect your data."
    },
    {
      question: "How quickly can I get my medicines?",
      answer: "Most orders are delivered within 15-30 minutes through our partner pharmacy network."
    },
    {
      question: "Do you work with insurance providers?",
      answer: "We're currently integrating with major insurance providers. Contact us for specific coverage questions."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#40A2E3] to-[#0D9276] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
                <FaHeadset className="text-white" />
                <span className="font-medium">24/7 Support Available</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Get In Touch
                <span className="block text-white/90">We're Here to Help</span>
              </h1>
              <p className="text-xl opacity-90 leading-relaxed">
                Have questions about our AI pharmacy services? Our team is ready to assist you with any inquiries about prescriptions, deliveries, or partnerships.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FaStar className="text-yellow-300" />
                  <span className="font-semibold">4.9/5 Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaCheckCircle className="text-green-300" />
                  <span className="font-semibold">98% Response Rate</span>
                </div>
              </div>
            </div>
            
            {/* Animated Visual */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaComments className="text-2xl text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Live Chat Support</div>
                    <div className="text-white/80">Typically replies in 2 minutes</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-2xl p-4 animate-pulse">
                    <div className="flex space-x-3">
                      <div className="w-8 h-8 bg-white/30 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-white/30 rounded w-3/4"></div>
                        <div className="h-3 bg-white/30 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/20 rounded-2xl p-4 ml-8">
                    <div className="text-white/90">Hello! How can we help you today?</div>
                  </div>
                  
                  <button className="w-full bg-white text-[#0D9276] py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                    Start Live Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 relative -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'animate-fadeInUp' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center text-white mb-4`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-1">{method.details}</p>
                <p className="text-gray-500 text-sm mb-4">{method.description}</p>
                <button className="w-full bg-[#40A2E3] text-white py-2 rounded-xl hover:bg-[#0D9276] transition-colors font-medium">
                  {method.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className={`bg-white rounded-3xl p-8 shadow-lg transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Send us a Message</h2>
                <p className="text-gray-600">We'll get back to you as soon as possible</p>
              </div>

              {isSubmitted && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-6 animate-fadeIn">
                  <div className="flex items-center space-x-3">
                    <FaCheckCircle className="text-green-500 text-2xl" />
                    <div>
                      <h4 className="font-semibold text-green-800">Message Sent Successfully!</h4>
                      <p className="text-green-600">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaUser className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#40A2E3] focus:border-transparent transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaEnvelope className="text-gray-400" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#40A2E3] focus:border-transparent transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#40A2E3] focus:border-transparent transition-all duration-300"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#40A2E3] focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Please describe your inquiry in detail..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-[#40A2E3] hover:bg-[#0D9276] transform hover:scale-105'
                  } text-white shadow-lg`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending Message...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <FaPaperPlane />
                      <span>Send Message</span>
                    </div>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info & FAQ */}
            <div className={`space-y-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {/* Business Hours */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-3">
                  <FaClock className="text-[#0D9276]" />
                  <span>Business Hours</span>
                </h3>
                <div className="space-y-4">
                  {supportHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                      <span className={`font-medium ${schedule.day === 'Emergency Support' ? 'text-red-600' : 'text-gray-700'}`}>
                        {schedule.day}
                      </span>
                      <span className={`font-semibold ${schedule.day === 'Emergency Support' ? 'text-red-600' : 'text-[#0D9276]'}`}>
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-4 hover:border-[#40A2E3] transition-colors">
                      <h4 className="font-semibold text-gray-800 mb-2">{faq.question}</h4>
                      <p className="text-gray-600 text-sm">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-gradient-to-r from-[#40A2E3] to-[#0D9276] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
                <p className="mb-6 opacity-90">Stay updated with the latest news and health tips</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl transition-all duration-300 hover:bg-white/30 ${social.color} backdrop-blur-sm`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Location Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Visit Our Office</h2>
            <p className="text-xl text-gray-600">Come see us in person at our headquarters</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-3xl p-8 text-white min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className="text-6xl mx-auto mb-4 opacity-80" />
                <h3 className="text-2xl font-bold mb-2">Interactive Map</h3>
                <p className="opacity-90 mb-4">123 Healthcare Avenue, Medical District</p>
                <p className="opacity-90 mb-6">New York, NY 10001, United States</p>
                <button className="bg-white text-[#0D9276] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                  Open in Google Maps
                </button>
              </div>
            </div>

            {/* Office Details */}
            <div className="space-y-6">
              <div className="bg-[#FFF6E9] rounded-2xl p-6">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">Headquarters</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <FaMapMarkerAlt className="text-[#0D9276] flex-shrink-0" />
                    <span className="text-gray-700">123 Healthcare Avenue, Medical District, NY 10001</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaPhone className="text-[#0D9276] flex-shrink-0" />
                    <span className="text-gray-700">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaEnvelope className="text-[#0D9276] flex-shrink-0" />
                    <span className="text-gray-700">hello@medifind.ai</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#BBE2EC] rounded-2xl p-6">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">Parking & Access</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Free parking available in front of building</li>
                  <li>• Wheelchair accessible entrance</li>
                  <li>• Metro station: 5-minute walk</li>
                  <li>• Bus stops located nearby</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-[#40A2E3] to-[#0D9276] rounded-2xl p-6 text-white">
                <h4 className="text-xl font-semibold mb-2">Emergency Contact</h4>
                <p className="mb-4">For urgent medical inquiries after hours</p>
                <div className="flex items-center space-x-3">
                  <FaPhone className="text-white" />
                  <span className="text-lg font-semibold">+1 (555) 911-MEDI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;