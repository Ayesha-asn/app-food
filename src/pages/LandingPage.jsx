import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Clock, ShieldCheck, MapPin, ChevronRight, Star } from 'lucide-react';

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen font-sans bg-gray-50">
      {/* Navbar */}
      <nav className="fixed w-full z-50 glass bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-brand-500 p-2 rounded-xl text-white">
                <ShoppingBag size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                Crave<span className="text-brand-500">Bite</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button className="text-gray-600 hover:text-brand-500 font-medium transition-colors cursor-pointer">How it works</button>
              <button className="text-gray-600 hover:text-brand-500 font-medium transition-colors cursor-pointer">Restaurants</button>
              <button className="text-gray-600 hover:text-brand-500 font-medium transition-colors cursor-pointer">Pricing</button>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/login" className="text-gray-700 hover:text-brand-500 font-medium px-4 py-2 transition-colors">
                Login
              </Link>
              <Link to="/register" className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transform hover:-translate-y-0.5 inline-block">
                Sign Up
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button className="w-full text-left block px-3 py-3 text-base font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-500 rounded-lg cursor-pointer">How it works</button>
              <button className="w-full text-left block px-3 py-3 text-base font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-500 rounded-lg cursor-pointer">Restaurants</button>
              <button className="w-full text-left block px-3 py-3 text-base font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-500 rounded-lg cursor-pointer">Pricing</button>
              <div className="pt-4 flex flex-col gap-3">
                <Link to="/login" className="w-full block text-center text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium px-4 py-3 rounded-xl transition-colors">
                  Login
                </Link>
                <Link to="/register" className="w-full block text-center bg-brand-500 hover:bg-brand-600 text-white px-4 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-brand-500/30">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <main className="flex-grow pt-20">
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 bg-brand-50/50 -skew-y-6 transform origin-top-left z-0"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-32 md:pb-36 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Hero Content */}
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 text-brand-600 font-medium text-sm mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                  </span>
                  Fastest delivery in your city
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
                  Craving something? <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-orange-400">
                    We deliver it fast.
                  </span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                  Discover the best local restaurants and get your favorite meals delivered fresh and hot to your doorstep in minutes.
                </p>
                
                {/* Search / CTA area */}
                <div className="bg-white p-2 rounded-2xl md:rounded-full shadow-xl shadow-gray-200 flex flex-col md:flex-row items-center gap-2 max-w-xl border border-gray-100">
                  <div className="flex items-center w-full md:w-auto flex-1 px-4 py-2 text-gray-500">
                    <MapPin className="text-brand-500 mr-2 flex-shrink-0" size={20} />
                    <input 
                      type="text" 
                      placeholder="Enter your delivery address" 
                      className="w-full bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 font-medium outline-none"
                    />
                  </div>
                  <Link to="/customer-dashboard" className="w-full md:w-auto bg-brand-500 hover:bg-brand-600 text-white px-8 py-3.5 rounded-xl md:rounded-full font-semibold transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap group cursor-pointer">
                    Explore Menu
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className="mt-8 flex items-center gap-4 text-sm font-medium text-gray-500">
                  <div className="flex -space-x-2">
                    <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=64&q=80" alt="User" />
                    <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=64&q=80" alt="User" />
                    <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=64&q=80" alt="User" />
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">+2k</div>
                  </div>
                  <span>Happy customers in your area</span>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative hidden lg:block">
                {/* Decorative elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-brand-200 to-orange-100 rounded-full blur-3xl opacity-60"></div>
                
                <div className="relative z-10 animate-[float_6s_ease-in-out_infinite]">
                  <img 
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Delicious Pizza" 
                    className="w-full h-auto object-cover rounded-full shadow-2xl border-8 border-white transform rotate-6 hover:rotate-0 transition-transform duration-700"
                  />
                  
                  {/* Floating badge 1 */}
                  <div className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-[bounce_3s_infinite]">
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Delivery time</p>
                      <p className="text-sm font-bold text-gray-900">15-20 mins</p>
                    </div>
                  </div>

                  {/* Floating badge 2 */}
                  <div className="absolute bottom-10 -right-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-[bounce_4s_infinite]">
                    <div className="bg-yellow-100 p-2 rounded-full text-yellow-500">
                      <Star size={20} fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Top Rated</p>
                      <p className="text-sm font-bold text-gray-900">4.9 / 5.0</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why choose CraveBite?</h2>
              <p className="text-lg text-gray-600">We don't just deliver food, we deliver an experience. Here is what makes us different from the rest.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-100 transition-all group">
                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-500 group-hover:text-white text-brand-500 transition-colors">
                  <Clock size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Super Fast Delivery</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our advanced routing system ensures your food arrives piping hot within 30 minutes, or your next meal is on us.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-100 transition-all group">
                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-500 group-hover:text-white text-brand-500 transition-colors">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Trusted Restaurants</h3>
                <p className="text-gray-600 leading-relaxed">
                  We partner only with the best hygiene-certified restaurants in your city to guarantee quality in every bite.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-100 transition-all group">
                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-500 group-hover:text-white text-brand-500 transition-colors">
                  <MapPin size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Live Order Tracking</h3>
                <p className="text-gray-600 leading-relaxed">
                  Know exactly where your food is with our real-time GPS tracking. Watch your meal's journey from kitchen to door.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-brand-500 p-2 rounded-xl text-white">
                  <ShoppingBag size={24} strokeWidth={2.5} />
                </div>
                <span className="text-2xl font-bold tracking-tight">
                  Crave<span className="text-brand-500">Bite</span>
                </span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Delivering happiness to your doorstep. The fastest and most reliable food delivery service in town.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
              <p className="text-gray-400 mb-4">Subscribe to get special offers and updates.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-brand-500 w-full border-none"
                />
                <button className="bg-brand-500 hover:bg-brand-600 px-4 py-2 rounded-r-lg transition-colors font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} CraveBite. All rights reserved.
            </p>
            <div className="flex space-x-6 text-gray-500">
              <a href="#" className="hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
