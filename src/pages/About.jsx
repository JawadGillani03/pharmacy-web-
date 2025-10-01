import React, { useState, useEffect } from 'react';
import { 
  FaHeartbeat, 
  FaBrain, 
  FaShieldAlt, 
  FaUsers, 
  FaRocket, 
  FaAward,
  FaMapMarkerAlt,
  FaClock,
  FaUserCheck,
  FaArrowRight,
  FaPlay,
  FaQuoteLeft
} from 'react-icons/fa';
import { HiLightningBolt, HiDocumentSearch } from 'react-icons/hi';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const missionStats = [
    { icon: <FaUsers className="text-2xl" />, number: "50,000+", label: "Happy Customers" },
    { icon: <FaMapMarkerAlt className="text-2xl" />, number: "500+", label: "Partner Pharmacies" },
    { icon: <FaClock className="text-2xl" />, number: "15min", label: "Average Delivery" },
    { icon: <FaUserCheck className="text-2xl" />, number: "98%", label: "Accuracy Rate" }
  ];

  const values = [
    {
      icon: <FaHeartbeat className="text-3xl" />,
      title: "Patient First",
      description: "Your health and convenience are our top priorities in every decision we make."
    },
    {
      icon: <FaBrain className="text-3xl" />,
      title: "AI Innovation",
      description: "Leveraging cutting-edge AI to make healthcare more accessible and efficient."
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Data Security",
      description: "Your medical information is protected with enterprise-grade security measures."
    },
    {
      icon: <HiLightningBolt className="text-3xl" />,
      title: "Speed & Efficiency",
      description: "Reducing medication access time from hours to minutes through technology."
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Medical Officer",
      bio: "Former healthcare executive with 15+ years in pharmaceutical industry",
      avatar: "👩‍⚕️"
    },
    {
      name: "Michael Rodriguez",
      role: "AI Research Lead",
      bio: "PhD in Computer Vision, specializing in medical document analysis",
      avatar: "👨‍💻"
    },
    {
      name: "Emily Watson",
      role: "Head of Pharmacy Relations",
      bio: "Experienced in building healthcare partnerships and networks",
      avatar: "👩‍💼"
    },
    {
      name: "David Kim",
      role: "Product Director",
      bio: "Passionate about creating seamless healthcare experiences",
      avatar: "👨‍🎓"
    }
  ];

  const timeline = [
    {
      year: "2022",
      title: "Company Founded",
      description: "Started with a vision to revolutionize medication access"
    },
    {
      year: "2023",
      title: "AI Engine Launched",
      description: "Developed proprietary prescription reading technology"
    },
    {
      year: "2024",
      title: "National Expansion",
      description: "Partnered with 500+ pharmacies across the country"
    },
    {
      year: "Future",
      title: "Global Reach",
      description: "Expanding to serve international healthcare markets"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className={`space-y-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 border border-[#40A2E3]/20">
                <FaRocket className="text-[#0D9276]" />
                <span className="text-[#0D9276] font-medium">About MediFind AI</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Revolutionizing
                <span className="text-[#0D9276] block">Medication Access</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                We're on a mission to transform how people access medications by combining 
                artificial intelligence with an extensive network of trusted pharmacies.
              </p>
              <div className="flex space-x-4">
                <button className="bg-[#40A2E3] text-white px-8 py-3 rounded-full hover:bg-[#0D9276] transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2">
                  <span>Our Story</span>
                  <FaArrowRight />
                </button>
                <button className="border-2 border-[#0D9276] text-[#0D9276] px-8 py-3 rounded-full hover:bg-[#0D9276] hover:text-white transition-all duration-300 flex items-center space-x-2">
                  <FaPlay />
                  <span>Watch Video</span>
                </button>
              </div>
            </div>

            {/* Visual */}
            <div className={`relative transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
                <div className="bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl p-6 text-white">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <HiDocumentSearch className="text-2xl" />
                    </div>
                    <div>
                      <div className="font-semibold">AI Prescription Analysis</div>
                      <div className="text-white/80 text-sm">Real-time Processing</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/10 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span>Text Recognition</span>
                        <span className="text-green-300">99%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-green-300 h-2 rounded-full w-[99%]"></div>
                      </div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span>Medicine Detection</span>
                        <span className="text-green-300">98%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-green-300 h-2 rounded-full w-[98%]"></div>
                      </div>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span>Dosage Accuracy</span>
                        <span className="text-green-300">97%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-green-300 h-2 rounded-full w-[97%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Stats */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To make healthcare accessible by leveraging AI to connect patients with the medications 
              they need, when they need them, through our trusted pharmacy network.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {missionStats.map((stat, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-[#0D9276] mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">From startup to healthcare innovation leader</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#40A2E3] to-[#0D9276] rounded-full"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div 
                  key={index}
                  className={`flex items-center w-full ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className="w-1/2"></div>
                  <div className="relative z-10 w-6 h-6 bg-[#0D9276] rounded-full border-4 border-white shadow-lg"></div>
                  <div className="w-1/2 p-6">
                    <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${index % 2 === 0 ? 'ml-6' : 'mr-6'}`}>
                      <div className="text-2xl font-bold text-[#40A2E3] mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Healthcare experts and technology innovators</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                <div className="text-[#0D9276] font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#40A2E3] to-[#0D9276]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
            <FaQuoteLeft className="text-white text-4xl mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Medication Access?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of patients and pharmacies already using MediFind AI to streamline healthcare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#0D9276] px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg">
                Get Started Today
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-[#0D9276] transition-all duration-300 font-semibold text-lg">
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;