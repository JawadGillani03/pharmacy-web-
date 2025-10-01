import React, { useState, useEffect } from 'react';
import { 
  FaUpload, 
  FaRobot, 
  FaMapMarkerAlt, 
  FaTruck, 
  FaUserMd, 
  FaStore, 
  FaMobileAlt,
  FaShieldAlt,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaStar,
  FaPlayCircle
} from 'react-icons/fa';
import { HiDocumentText } from 'react-icons/hi';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <FaUpload className="text-3xl" />,
      title: "Upload Prescription",
      description: "Simply snap a photo of your doctor's prescription and let our AI do the rest"
    },
    {
      icon: <FaRobot className="text-3xl" />,
      title: "AI-Powered Extraction",
      description: "Advanced AI technology accurately reads and extracts medicine information"
    },
    {
      icon: <FaMapMarkerAlt className="text-3xl" />,
      title: "Find Nearest Pharmacy",
      description: "Instantly match medicines with availability in nearby registered stores"
    },
    {
      icon: <FaTruck className="text-3xl" />,
      title: "Quick Delivery",
      description: "Get your medicines delivered to your doorstep or ready for pickup"
    }
  ];

  const howItWorks = [
    {
      step: "01",
      icon: <HiDocumentText className="text-2xl" />,
      title: "Upload Prescription",
      description: "Take a clear photo of your prescription"
    },
    {
      step: "02",
      icon: <FaRobot className="text-2xl" />,
      title: "AI Processing",
      description: "Our AI extracts medicine details automatically"
    },
    {
      step: "03",
      icon: <FaStore className="text-2xl" />,
      title: "Store Matching",
      description: "Find pharmacies with your medicines in stock"
    },
    {
      step: "04",
      icon: <FaTruck className="text-2xl" />,
      title: "Get Medicines",
      description: "Choose delivery or pickup from nearest store"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      comment: "This app saved me so much time! Found all my medicines in one store nearby.",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Customer",
      comment: "The AI prescription reading is incredibly accurate. Highly recommended!",
      rating: 5
    },
    {
      name: "Dr. Emily Wilson",
      role: "Healthcare Professional",
      comment: "As a doctor, I appreciate how this streamlines medication access for my patients.",
      rating: 5
    }
  ];

  const stats = [
    { number: "50K+", label: "Prescriptions Processed" },
    { number: "500+", label: "Partner Pharmacies" },
    { number: "98%", label: "Accuracy Rate" },
    { number: "15min", label: "Average Delivery" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
      

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className={`space-y-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Find Your Medicines 
                <span className="text-[#0D9276] block">Instantly</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Upload your prescription and let our AI find available medicines at nearby pharmacies. 
                Fast, reliable, and hassle-free medication access.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#40A2E3] text-white px-8 py-4 rounded-full hover:bg-[#0D9276] transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 text-lg font-semibold">
                  <span>Upload Prescription</span>
                  <FaArrowRight />
                </button>
                <button className="border-2 border-[#0D9276] text-[#0D9276] px-8 py-4 rounded-full hover:bg-[#0D9276] hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg font-semibold">
                  <FaPlayCircle />
                  <span>How It Works</span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-[#0D9276]">{stat.number}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual */}
            <div className={`relative transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
                <div className="bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl p-6 text-white">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <FaMobileAlt className="text-2xl" />
                    </div>
                    <div>
                      <div className="font-semibold">Prescription Scan</div>
                      <div className="text-white/80 text-sm">AI Processing...</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg">
                      <span>Medicine Detection</span>
                      <span className="text-green-300">✓ Complete</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg">
                      <span>Dosage Analysis</span>
                      <span className="text-green-300">✓ Complete</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg">
                      <span>Store Matching</span>
                      <span className="text-yellow-300">In Progress</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-[#FFF6E9] rounded-2xl p-4 shadow-lg border">
                <FaShieldAlt className="text-2xl text-[#0D9276]" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#BBE2EC] rounded-2xl p-4 shadow-lg border">
                <FaStore className="text-2xl text-[#40A2E3]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How We Help You</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform makes getting your medicines easier than ever before
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Simple 4-Step Process</h2>
            <p className="text-xl text-gray-600">Get your medicines in just a few clicks</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-16 left-20 right-20 h-1 bg-[#40A2E3]/30 rounded-full"></div>
            
            {howItWorks.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="w-12 h-12 bg-[#0D9276] text-white rounded-full flex items-center justify-center text-sm font-bold absolute -top-4 left-1/2 transform -translate-x-1/2 shadow-lg">
                    {step.step}
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl flex items-center justify-center text-white mx-auto mb-4 mt-4">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Trusted by patients and healthcare professionals</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-[#40A2E3] rounded-full flex items-center justify-center text-white text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-[#0D9276] text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#40A2E3] to-[#0D9276]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Your Medicines?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who get their medications quickly and easily
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#0D9276] px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg flex items-center justify-center space-x-2">
              <FaUpload />
              <span>Upload Prescription Now</span>
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-[#0D9276] transition-all duration-300 transform hover:scale-105 font-semibold text-lg">
              Pharmacy Registration
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-[#40A2E3] rounded-full flex items-center justify-center">
                  <FaUserMd className="text-white text-sm" />
                </div>
                <span className="text-xl font-bold">MediFind AI</span>
              </div>
              <p className="text-gray-400">
                AI-powered pharmacy solution making healthcare accessible to everyone.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <div><a href="#features" className="hover:text-white transition-colors">Features</a></div>
                <div><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></div>
                <div><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Pharmacies</h4>
              <div className="space-y-2 text-gray-400">
                <div><a href="#" className="hover:text-white transition-colors">Register Your Store</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Partner Login</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Benefits</a></div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <div>support@medifind.ai</div>
                <div>+1 (555) 123-4567</div>
                <div>24/7 Customer Support</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MediFind AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;