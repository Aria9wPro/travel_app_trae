import { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  Sun, 
  Navigation, 
  Utensils, 
  Plane, 
  Hotel, 
  Camera, 
  Search,
  Star,
  Clock,
  Car
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SmartPlanSection } from './components/SmartPlanSection';

function App() {
  const [activeTab, setActiveTab] = useState('smart-plan');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                Wanderlust
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Home', 'Destinations', 'Community', 'Bookings'].map((item) => (
                <a key={item} href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                  {item}
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                Plan Trip
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80" 
            alt="Travel background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-gray-50" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-[-10vh]">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Discover Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
              Great Adventure
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
          >
            From smart route planning to aesthetic community sharing, we make every journey unforgettable.
          </motion.p>
        </div>
      </section>

      {/* Main Content Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-32 relative z-20">
        
        {/* Features Navigation */}
        <div className="bg-white rounded-2xl shadow-xl p-2 mb-12 flex overflow-x-auto hide-scrollbar border border-gray-100">
          {[
            { id: 'smart-plan', icon: <MapPin className="w-4 h-4" />, label: 'Smart Planner' },
            { id: 'planning', icon: <Calendar className="w-4 h-4" />, label: 'Planning' },
            { id: 'attractions', icon: <MapPin className="w-4 h-4" />, label: 'Attractions' },
            { id: 'routes', icon: <Navigation className="w-4 h-4" />, label: 'Routes' },
            { id: 'restaurants', icon: <Utensils className="w-4 h-4" />, label: 'Dining' },
            { id: 'booking', icon: <Hotel className="w-4 h-4" />, label: 'Booking' },
            { id: 'community', icon: <Camera className="w-4 h-4" />, label: 'Community' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Feature Sections Content */}
        <div className="min-h-[500px]">
          {activeTab === 'smart-plan' && <SmartPlanSection />}
          {activeTab === 'planning' && <PlanningSection />}
          {activeTab === 'attractions' && <AttractionsSection />}
          {activeTab === 'routes' && <RoutesSection />}
          {activeTab === 'restaurants' && <RestaurantsSection />}
          {activeTab === 'booking' && <BookingSection />}
          {activeTab === 'community' && <CommunitySection />}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
          <p>© 2026 Wanderlust Travel App. Designed for the ultimate journey.</p>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents for each section to keep App.tsx clean

function PlanningSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Travel Planning Templates</h2>
          <p className="text-gray-500 mt-2">Start with a curated template for your perfect trip</p>
        </div>
        <button className="text-blue-600 font-medium hover:underline">View All Templates</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Weekend Getaway", days: "3 Days", type: "Relaxation", img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80" },
          { title: "Cultural Immersion", days: "7 Days", type: "Exploration", img: "https://images.unsplash.com/photo-1513635269975-5969336cd182?auto=format&fit=crop&w=800&q=80" },
          { title: "Nature & Hiking", days: "5 Days", type: "Adventure", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" }
        ].map((tpl, i) => (
          <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 cursor-pointer">
            <div className="h-48 overflow-hidden">
              <img src={tpl.img} alt={tpl.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{tpl.type}</span>
                <span className="flex items-center text-sm text-gray-500"><Clock className="w-4 h-4 mr-1" /> {tpl.days}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mt-3">{tpl.title}</h3>
              <p className="text-gray-500 mt-2 text-sm line-clamp-2">A perfectly balanced itinerary combining must-see sights with hidden local gems.</p>
              <button className="mt-4 w-full py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">Use Template</button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function AttractionsSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Recommended Attractions</h2>
        <p className="text-gray-500 mt-2">Discover places matched to the season and weather</p>
      </div>

      <div className="flex space-x-4 mb-6">
        <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center space-x-2 text-sm">
          <Sun className="w-4 h-4 text-orange-500" />
          <span className="font-medium">24°C Sunny</span>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center space-x-2 text-sm">
          <Calendar className="w-4 h-4 text-blue-500" />
          <span className="font-medium">Spring Season</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <img src={`https://picsum.photos/seed/places${i}/200/200`} className="w-32 h-32 rounded-xl object-cover" alt="Attraction" />
            <div className="ml-4 flex flex-col justify-center">
              <div className="flex items-center text-yellow-400 text-sm mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span className="ml-1 text-gray-700 font-medium">4.8</span>
                <span className="mx-2 text-gray-300">•</span>
                <span className="text-gray-500">2-3 Hours</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Scenic Mountain Valley</h3>
              <p className="text-gray-500 text-sm mt-1">Perfect for spring. Moderate walking required.</p>
              <button className="mt-3 text-sm text-blue-600 font-medium self-start hover:underline">Add to Itinerary</button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function RoutesSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Route Planning</h2>
      
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="relative border-l-2 border-blue-100 ml-4 space-y-8 py-2">
          
          <div className="relative pl-8">
            <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1 border-4 border-white"></div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-lg">Hotel Check-out</h4>
                <p className="text-sm text-gray-500">09:00 AM</p>
              </div>
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute -left-[14px] top-1/2 -translate-y-1/2 bg-white p-1 rounded-full border border-gray-200">
              <Car className="w-4 h-4 text-gray-500" />
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-sm flex items-center justify-between">
              <span className="text-gray-600">Taxi / Ride-hailing</span>
              <span className="font-medium">15 mins • $12</span>
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1 border-4 border-white"></div>
            <div>
              <h4 className="font-bold text-lg">National Museum</h4>
              <p className="text-sm text-gray-500">09:30 AM - 12:00 PM</p>
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute -left-[14px] top-1/2 -translate-y-1/2 bg-white p-1 rounded-full border border-gray-200">
              <Navigation className="w-4 h-4 text-gray-500" />
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-sm flex items-center justify-between">
              <span className="text-gray-600">Walking</span>
              <span className="font-medium">10 mins • Free</span>
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute w-4 h-4 bg-teal-500 rounded-full -left-[9px] top-1 border-4 border-white"></div>
            <div>
              <h4 className="font-bold text-lg">Local Seafood Restaurant</h4>
              <p className="text-sm text-gray-500">12:15 PM - 01:30 PM</p>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

function RestaurantsSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Local Dining & Specialties</h2>
        <p className="text-gray-500 mt-2">Explore authentic flavors and highly-rated restaurants</p>
      </div>

      <div className="flex gap-3 mb-6 overflow-x-auto hide-scrollbar pb-2">
        {['All', 'Seafood', 'Spicy', 'Street Food', 'Fine Dining', 'Cafes'].map((tag) => (
          <button key={tag} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-medium hover:border-blue-500 hover:text-blue-600 transition-colors whitespace-nowrap">
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img src={`https://picsum.photos/seed/food${i}/600/400`} alt="Food" className="w-full h-40 object-cover" />
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">Ocean View Grill</h3>
                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">9.2</span>
              </div>
              <p className="text-sm text-gray-500 mb-3">Specialty: Grilled Lobster, Paella</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm font-medium">$$$ • Seafood</span>
                <button className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-md font-medium hover:bg-blue-100 transition-colors">Book Table</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BookingSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Reservations</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                <Plane className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Flight: NY to Paris</h4>
                <p className="text-sm text-gray-500">Oct 12, 10:30 AM • Delta Airlines</p>
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">Manage</button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center">
                <Hotel className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Grand Plaza Hotel</h4>
                <p className="text-sm text-gray-500">Oct 12 - Oct 18 • 1 Room, 2 Guests</p>
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">Manage</button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-teal-500 p-6 rounded-2xl shadow-lg text-white">
          <h3 className="text-xl font-bold mb-4">Book New</h3>
          <div className="space-y-3">
            {['Flights', 'Trains', 'Hotels', 'Homestays'].map((item) => (
              <button key={item} className="w-full bg-white/20 hover:bg-white/30 transition-colors py-3 rounded-xl flex items-center justify-between px-4 font-medium backdrop-blur-sm">
                {item}
                <span className="text-xl">+</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CommunitySection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Travel Aesthetic Community</h2>
          <p className="text-gray-500 mt-2">Get inspired by beautiful moments shared by travelers</p>
        </div>
        <button className="bg-gray-900 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-gray-800 transition-colors">
          Share Post
        </button>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow group cursor-pointer">
            <div className="relative">
              <img src={`https://picsum.photos/seed/travel${i}/600/${500 + (i % 3) * 100}`} alt="Community post" className="w-full h-auto" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium flex items-center"><Star className="w-5 h-5 mr-1 fill-current" /> 1.2k</span>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-800 line-clamp-2 mb-3">
                Found this amazing hidden cafe in the old town! The aesthetics are just perfect for a slow afternoon. ☕️✨
              </p>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-200 rounded-full overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Avatar" />
                </div>
                <span className="ml-2 text-xs font-medium text-gray-600">@traveler_{i}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default App;