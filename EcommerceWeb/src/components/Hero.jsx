// frontend/src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
      {/* Background Blob/Shape (Optional Decorative) */}
      <div className="absolute inset-0 opacity-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-full">
          <path fill="#ffffff" fillOpacity="0.1" d="M0,128L48,144C96,160,192,192,288,186.7C384,181,480,139,576,133.3C672,128,768,160,864,176C960,192,1056,192,1152,192C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          
          {/* Text Content */}
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              Welcome to <span className="text-blue-300">ShopX</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
              Discover premium tech gadgets, electronics, and lifestyle products at unbeatable prices. Fast shipping, secure checkout, and 24/7 support.
            </p>
            <div className="space-x-4">
              <a
                href="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg transition transform hover:scale-105"
              >
                Shop Now
              </a>
              <a
                href="#featured"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold transition"
              >
                Explore
              </a>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="lg:w-1/2 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600&h=500&fit=crop&crop=edges"
              alt="Premium Electronics"
              className="rounded-xl shadow-2xl transform hover:scale-105 transition duration-500 max-w-full h-auto"
            />
          </div>

        </div>
      </div>

      {/* Decorative Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-400 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-pink-400 rounded-full opacity-20 animate-bounce"></div>
    </section>
  );
}