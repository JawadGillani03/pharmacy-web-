import React, { useState, useEffect } from 'react';
import { 
  FaSearch, 
  FaMapMarkerAlt, 
  FaStar, 
  FaClock, 
  FaPhone, 
  FaShoppingCart,
  FaFilter,
  FaTimes,
  FaTruck,
  FaHeart,
  FaShare,
  FaChevronDown,
  FaChevronUp,
  FaStore,
  FaPills,
  FaCapsules,
  FaSyringe,
  FaPrescriptionBottle,
  FaMap,
  FaExternalLinkAlt
} from 'react-icons/fa';

const Stores = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [showFilters, setShowFilters] = useState(false);
  const [expandedStore, setExpandedStore] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const categories = [
    { id: 'all', name: 'All Medicines', icon: <FaPills /> },
    { id: 'prescription', name: 'Prescription', icon: <FaPrescriptionBottle /> },
    { id: 'overcounter', name: 'Over Counter', icon: <FaCapsules /> },
    { id: 'chronic', name: 'Chronic Care', icon: <FaSyringe /> },
    { id: 'wellness', name: 'Wellness', icon: <FaHeart /> }
  ];

  const stores = [
    {
      id: 1,
      name: "MediCare Central Pharmacy",
      rating: 4.8,
      reviewCount: 1247,
      deliveryTime: "15-30 min",
      distance: "0.8 km",
      phone: "+1 (555) 123-4567",
      image: "🏪",
      featured: true,
      deliveryFee: "$2.99",
      minOrder: "$15",
      address: "123 Healthcare Ave, Medical District, NY 10001",
      coordinates: { lat: 40.7128, lng: -74.0060 },
      medicines: [
        { id: 1, name: "Amoxicillin 500mg", price: 12.99, originalPrice: 15.99, discount: 19, category: 'prescription', inStock: true },
        { id: 2, name: "Lipitor 20mg", price: 24.99, originalPrice: 29.99, discount: 17, category: 'prescription', inStock: true },
        { id: 3, name: "Vitamin D3 1000IU", price: 8.99, originalPrice: 10.99, discount: 18, category: 'wellness', inStock: true },
        { id: 4, name: "Metformin 500mg", price: 15.99, originalPrice: 18.99, discount: 16, category: 'chronic', inStock: false },
        { id: 5, name: "Ibuprofen 200mg", price: 5.99, originalPrice: 6.99, discount: 14, category: 'overcounter', inStock: true }
      ]
    },
    {
      id: 2,
      name: "QuickCare Pharmacy",
      rating: 4.6,
      reviewCount: 892,
      deliveryTime: "20-40 min",
      distance: "1.2 km",
      phone: "+1 (555) 234-5678",
      image: "💊",
      featured: false,
      deliveryFee: "Free",
      minOrder: "$25",
      address: "456 Wellness Street, Health Center, NY 10002",
      coordinates: { lat: 40.7218, lng: -74.0065 },
      medicines: [
        { id: 6, name: "Atorvastatin 10mg", price: 18.99, originalPrice: 22.99, discount: 17, category: 'prescription', inStock: true },
        { id: 7, name: "Omeprazole 20mg", price: 14.99, originalPrice: 17.99, discount: 17, category: 'prescription', inStock: true },
        { id: 8, name: "Vitamin C 1000mg", price: 12.99, originalPrice: 14.99, discount: 13, category: 'wellness', inStock: true },
        { id: 9, name: "Aspirin 81mg", price: 4.99, originalPrice: 5.99, discount: 17, category: 'overcounter', inStock: true }
      ]
    },
    {
      id: 3,
      name: "HealthPlus Pharmacy",
      rating: 4.9,
      reviewCount: 1563,
      deliveryTime: "10-25 min",
      distance: "0.5 km",
      phone: "+1 (555) 345-6789",
      image: "🏥",
      featured: true,
      deliveryFee: "$1.99",
      minOrder: "$10",
      address: "789 Medical Plaza, Downtown, NY 10003",
      coordinates: { lat: 40.7058, lng: -74.0110 },
      medicines: [
        { id: 10, name: "Lisinopril 10mg", price: 9.99, originalPrice: 11.99, discount: 17, category: 'prescription', inStock: true },
        { id: 11, name: "Metoprolol 25mg", price: 11.99, originalPrice: 13.99, discount: 14, category: 'prescription', inStock: true },
        { id: 12, name: "Fish Oil 1200mg", price: 16.99, originalPrice: 19.99, discount: 15, category: 'wellness', inStock: true },
        { id: 13, name: "Insulin Syringes", price: 22.99, originalPrice: 26.99, discount: 15, category: 'chronic', inStock: true }
      ]
    },
    {
      id: 4,
      name: "Neighborhood Drugstore",
      rating: 4.4,
      reviewCount: 567,
      deliveryTime: "25-45 min",
      distance: "1.8 km",
      phone: "+1 (555) 456-7890",
      image: "🛒",
      featured: false,
      deliveryFee: "$3.99",
      minOrder: "$20",
      address: "321 Community Center, Uptown, NY 10004",
      coordinates: { lat: 40.7328, lng: -74.0010 },
      medicines: [
        { id: 14, name: "Simvastatin 20mg", price: 13.99, originalPrice: 16.99, discount: 18, category: 'prescription', inStock: true },
        { id: 15, name: "Acetaminophen 500mg", price: 6.99, originalPrice: 7.99, discount: 13, category: 'overcounter', inStock: true },
        { id: 16, name: "Calcium 600mg", price: 10.99, originalPrice: 12.99, discount: 15, category: 'wellness', inStock: false }
      ]
    }
  ];

  const openGoogleMaps = (store) => {
    const { lat, lng } = store.coordinates;
    const address = encodeURIComponent(store.address);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${address}`;
    window.open(googleMapsUrl, '_blank');
  };

  const openDirections = (store) => {
    const { lat, lng } = store.coordinates;
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
    window.open(googleMapsUrl, '_blank');
  };

  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.medicines.some(med => med.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || 
      store.medicines.some(med => med.category === selectedCategory);
    
    const matchesPrice = store.medicines.some(med => 
      med.price >= priceRange[0] && med.price <= priceRange[1]
    );

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const toggleStoreExpand = (storeId) => {
    setExpandedStore(expandedStore === storeId ? null : storeId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6E9] to-[#BBE2EC]">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-[#40A2E3] to-[#0D9276] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Find Your Medicines
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Discover pharmacies near you with the best prices and fastest delivery
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white/80 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 w-full max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for medicines or pharmacies..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#40A2E3] focus:border-transparent transition-all duration-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-[#40A2E3] text-white px-6 py-3 rounded-2xl hover:bg-[#0D9276] transition-all duration-300"
            >
              <FaFilter />
              <span>Filters</span>
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-200 animate-fadeIn">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <FaTimes className="text-gray-500 hover:text-gray-700" />
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Categories */}
                <div>
                  <h4 className="font-medium text-gray-700 mb-3">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                          selectedCategory === category.id
                            ? 'bg-[#0D9276] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category.icon}
                        <span>{category.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stores Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Nearby Pharmacies ({filteredStores.length})
            </h2>
            <div className="text-gray-600">
              Sorted by: <span className="text-[#0D9276] font-semibold">Distance</span>
            </div>
          </div>

          <div className="grid gap-6">
            {filteredStores.map((store, index) => (
              <div
                key={store.id}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 ${
                  isVisible ? 'animate-fadeInUp' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Store Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#40A2E3] to-[#0D9276] rounded-2xl flex items-center justify-center text-white text-2xl">
                        {store.image}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-semibold text-gray-800">{store.name}</h3>
                          {store.featured && (
                            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                              Featured
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <FaStar className="text-yellow-400" />
                            <span>{store.rating}</span>
                            <span>({store.reviewCount})</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaMapMarkerAlt className="text-[#0D9276]" />
                            <span>{store.distance}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaClock className="text-[#40A2E3]" />
                            <span>{store.deliveryTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleStoreExpand(store.id)}
                      className="flex items-center space-x-2 text-[#0D9276] hover:text-[#40A2E3] transition-colors"
                    >
                      <span>{expandedStore === store.id ? 'Show Less' : 'View Medicines'}</span>
                      {expandedStore === store.id ? <FaChevronUp /> : <FaChevronDown />}
                    </button>
                  </div>
                </div>

                {/* Store Details */}
                <div className="p-6 bg-gray-50/50">
                  <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <FaTruck className="text-[#0D9276]" />
                      <span>Delivery: {store.deliveryFee}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaShoppingCart className="text-[#0D9276]" />
                      <span>Min: {store.minOrder}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaPhone className="text-[#0D9276]" />
                      <span>{store.phone}</span>
                    </div>
                    <div className="lg:col-span-2 flex gap-2">
                      <button 
                        onClick={() => openGoogleMaps(store)}
                        className="flex items-center space-x-2 bg-[#40A2E3] text-white px-4 py-2 rounded-full hover:bg-[#0D9276] transition-colors flex-1 justify-center"
                      >
                        <FaMap />
                        <span>View Map</span>
                      </button>
                      <button 
                        onClick={() => openDirections(store)}
                        className="flex items-center space-x-2 border border-[#0D9276] text-[#0D9276] px-4 py-2 rounded-full hover:bg-[#0D9276] hover:text-white transition-colors flex-1 justify-center"
                      >
                        <FaExternalLinkAlt />
                        <span>Directions</span>
                      </button>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="mt-4 flex items-start space-x-2 text-sm text-gray-600">
                    <FaMapMarkerAlt className="text-[#0D9276] mt-0.5 flex-shrink-0" />
                    <span>{store.address}</span>
                  </div>
                </div>

                {/* Medicines Grid - Expanded View */}
                {expandedStore === store.id && (
                  <div className="p-6 border-t border-gray-100 animate-slideDown">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-semibold text-gray-800">Available Medicines</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <FaMapMarkerAlt className="text-[#0D9276]" />
                        <span>Store Location: {store.address}</span>
                        <button 
                          onClick={() => openGoogleMaps(store)}
                          className="text-[#40A2E3] hover:text-[#0D9276] transition-colors flex items-center space-x-1"
                        >
                          <FaExternalLinkAlt className="text-xs" />
                          <span>Open in Maps</span>
                        </button>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {store.medicines.map(medicine => (
                        <div
                          key={medicine.id}
                          className="border border-gray-200 rounded-xl p-4 hover:border-[#40A2E3] transition-all duration-300 bg-white"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h5 className="font-semibold text-gray-800">{medicine.name}</h5>
                              <span className="text-xs text-gray-500 capitalize">{medicine.category}</span>
                            </div>
                            {medicine.discount > 0 && (
                              <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
                                -{medicine.discount}%
                              </span>
                            )}
                          </div>
                          
                          <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg font-bold text-[#0D9276]">${medicine.price}</span>
                              {medicine.originalPrice > medicine.price && (
                                <span className="text-sm text-gray-500 line-through">${medicine.originalPrice}</span>
                              )}
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              medicine.inStock 
                                ? 'bg-green-100 text-green-600' 
                                : 'bg-red-100 text-red-600'
                            }`}>
                              {medicine.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                          
                          <button 
                            disabled={!medicine.inStock}
                            className={`w-full py-2 rounded-lg transition-all duration-300 ${
                              medicine.inStock
                                ? 'bg-[#40A2E3] hover:bg-[#0D9276] text-white'
                                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            {medicine.inStock ? 'Add to Cart' : 'Out of Stock'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredStores.length === 0 && (
            <div className="text-center py-12">
              <FaStore className="text-6xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No pharmacies found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#40A2E3] to-[#0D9276]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
            <FaStore className="text-white text-5xl mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-6">
              Pharmacy Owners
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join our network and reach more customers in your area. Increase your sales with our AI-powered platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#0D9276] px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg">
                Register Your Pharmacy
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-[#0D9276] transition-all duration-300 font-semibold text-lg">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stores;