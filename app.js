function Hero() {
  return (
    <div className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1532906619279-a7852e05391f?q=80&w=1920&auto=format&fit=crop" 
          alt="Hero" 
          className="w-full h-full object-cover opacity-80"
        />
      </div>
      
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-400">
          The Ultimate Monoposto Collection
        </h1>
        <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto font-light">
          Elevate your racing experience with premium liveries, setups, and community presets.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="customization.html" className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
            Explore Customization
          </a>
          <a href="laps.html" className="glass-btn px-8 py-3 rounded-full font-semibold">
            View Lap Records
          </a>
        </div>
      </div>
    </div>
  );
}

function FeaturedSection() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-24">
            <h2 className="text-3xl font-bold mb-12 text-center">Featured Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer">
                    <img 
                        src="https://images.unsplash.com/photo-1621287959082-20d41dfd490c?q=80&w=800&auto=format&fit=crop" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                        <h3 className="text-2xl font-bold mb-2">Livery Packs</h3>
                        <p className="text-gray-300">Latest season team designs</p>
                    </div>
                 </div>
                 <div className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer">
                    <img 
                        src="https://images.unsplash.com/photo-1599407335629-9dc47c944445?q=80&w=800&auto=format&fit=crop" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                        <h3 className="text-2xl font-bold mb-2">Helmets & Suits</h3>
                        <p className="text-gray-300">Driver specific gear</p>
                    </div>
                 </div>
                 <div className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer">
                    <img 
                        src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                        <h3 className="text-2xl font-bold mb-2">Lap Presets</h3>
                        <p className="text-gray-300">Pro setups for every track</p>
                    </div>
                 </div>
            </div>
        </div>
    )
}

function App() {
  return (
    <div className="min-h-screen" data-name="app" data-file="app.js">
      <Header />
      <Hero />
      <FeaturedSection />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);