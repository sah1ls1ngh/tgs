import React, { useState } from 'react';
import { 
  Menu, 
  X,
  ShoppingCart, 
  ArrowRight, 
  ChevronRight, 
  Heart, 
  PlusCircle, 
  ExternalLink, 
  Home, 
  ShoppingBag, 
  BookOpen, 
  User,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PRODUCTS = [
  {
    id: 1,
    name: "Forest Green Hoodie",
    price: "R 899",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBtVTZeIzEwZSNWC5lWtpTrd6-sRwvJ7TaOKRs18_HuJlYAVYpLUmwIFjnxWAydFbLN_PAsbhBzcEuBbZEvBYNjS9htQ_QWP_N-WIizYGmwmH18QJ-JIxtnFInA3EJR7Fp9iTc2ijmLrhup6KEy37mvZc9ZfEUSMcSN_Dfeve7jhJaoay-dOiYe_XfkPxPN1qJ-g-e2xI1KNe_cOFJ3c3nWSEU3Vw34S2vhvfBBDiPeXWblBn0DHCDOwdI4P9NiFutDb3_gYW8-1Zn"
  },
  {
    id: 2,
    name: "Charcoal Tee",
    price: "R 450",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAieXTXKJKC-Xvh1XVc3QnmyV2mnFSgBADpasWKhqCKcd1rm1eMhGN4kLFqh5vzMHHPrt8oo9uSJczJZI4fC5RiZdc8_TN2yEPnTtK715baOSPnT0HjjXZAKa-xEK4RFxhBXuwDgXIaBUQAXQdqYPV21MmiRgXnqFE2x4cH_M1fiI1CLEqV7TycjGCPtQM4unM8r2yKRHSt6P3yTERxCijkmdE9ISYi2eu76bezPdtWJzqJi5Na2Wel8k7-6dE8jbIFb9YijBoauVhV"
  },
  {
    id: 3,
    name: "Gold-Embroidered Cap",
    price: "R 350",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCerIUrjygFkAhRaiyX5klse2-uxmQz63rvEvaZTsHvpR9Api2Bytoa5OyyeF_n2lHpruza-yQfLDT-lRdqwOxZjuQvwPbSm8WQviCJwJIYKAanJbv9XU-W7yTdwFsqJWW2rcBC3s0wnJsOovSkS2I8dI1YWxireC6tf1oRvVqZfA9WRUjz-GhLSY6HOfrOPvRtzSw4UMIDz_Gwyu-VhYxJ85TwBPni_eVCITN6DlR8mA5qdUsDSFZedLaSHpQ1hFILEF48IdzilGih"
  },
  {
    id: 4,
    name: "Midnight Bomber",
    price: "R 1200",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen pb-24 md:pb-0 bg-background-dark selection:bg-accent-gold selection:text-background-dark">
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-background-dark z-[70] p-8 flex flex-col border-r border-white/5"
            >
              <div className="flex justify-between items-center mb-12">
                <Logo />
                <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <nav className="flex flex-col gap-6">
                {['New Arrivals', 'Collections', 'Stories', 'About Us', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href="#" 
                    className="text-2xl font-display font-bold text-slate-100 hover:text-accent-gold transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </nav>

              <div className="mt-auto pt-8 border-t border-white/5">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Follow Us</p>
                <div className="flex gap-4">
                  {['IG', 'TW', 'FB'].map(social => (
                    <span key={social} className="text-sm font-bold text-slate-300 hover:text-accent-gold cursor-pointer">{social}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Header */}
      <header className="hidden md:flex sticky top-0 z-50 items-center justify-between px-12 py-6 bg-background-dark/90 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-12">
          <Logo />
          <nav className="flex items-center gap-8">
            {['Shop', 'Collections', 'Stories', 'Heritage'].map(item => (
              <a key={item} href="#" className="text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-accent-gold transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="w-5 h-5 text-slate-400 group-hover:text-accent-gold transition-colors cursor-pointer" />
          </div>
          <button className="relative p-1 group">
            <ShoppingCart className="text-slate-100 w-6 h-6 group-hover:text-accent-gold transition-colors" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-gold text-[10px] font-bold text-background-dark">2</span>
          </button>
          <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-bold text-sm transition-all hover:scale-105">
            LOG IN
          </button>
        </div>
      </header>

      {/* Mobile Header */}
      <nav className="md:hidden sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-background-dark/90 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center gap-4">
          <Menu 
            className="text-accent-gold w-6 h-6 cursor-pointer hover:scale-110 transition-transform" 
            onClick={() => setIsMenuOpen(true)}
          />
        </div>
        <Logo />
        <div className="flex items-center gap-4">
          <button className="relative p-1">
            <ShoppingCart className="text-slate-100 w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-gold text-[10px] font-bold text-background-dark">2</span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 py-2 md:py-8"
        >
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[21/9] group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ 
                backgroundImage: `linear-gradient(to top, rgba(22, 29, 21, 0.9) 0%, rgba(22, 29, 21, 0.2) 50%, rgba(0,0,0,0) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDUR6R21eY_w-2QSig0A--bOzbCszkrbZ3rj0Ab7GxcqURu7cEJZNvJwUAm5qxBh3m8vFNcROISkanasPlfIaCr24uLtVUgLW5b5-9Twmy7nm-KvLquj_IslHqSI0PJFiaS0tOAPTdCHXdmIgVTQZQlM3vHYCN034v44rRRstzK4vSbHhRVSw5AyHpa8M_bwBenvOl-8qMzfSnPTjY2iYc32wnv8Rr2SoNOKMoOgByugkMRYlK_D3_w_YvGaM0JseBN5bG_pMaBYsis")` 
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 gap-2 md:gap-4">
              <span className="inline-block w-fit px-4 py-1.5 bg-accent-gold text-background-dark text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-full">New Drop</span>
              <h2 className="text-3xl md:text-6xl font-display font-extrabold leading-tight text-white max-w-[80%] md:max-w-[60%]">
                The Spaza Collection - Stocked with Style
              </h2>
              <button className="mt-4 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-sm md:text-base w-fit transition-all hover:translate-x-2">
                SHARP SHARP <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* New Drops Grid */}
        <section className="px-4 py-8 md:py-16">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div>
              <p className="text-accent-gold text-xs md:text-sm font-bold uppercase tracking-widest mb-1 md:mb-2">Latest Arrivals</p>
              <h3 className="text-2xl md:text-4xl font-display font-extrabold text-slate-100">New Drops</h3>
            </div>
            <a className="text-accent-gold text-sm md:text-base font-bold flex items-center gap-1 hover:underline group" href="#">
              View All <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -8 }}
                className="flex flex-col gap-4 group cursor-pointer"
              >
                <div className="relative w-full aspect-[3/4] bg-charcoal rounded-2xl overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url("${product.image}")` }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <button className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent-gold hover:text-background-dark transition-all scale-0 group-hover:scale-100">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform">
                    <button className="w-full bg-white text-background-dark py-3 rounded-xl font-bold text-xs uppercase tracking-widest">
                      Quick Add
                    </button>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm md:text-lg font-display font-bold text-slate-100">{product.name}</h4>
                  <p className="text-accent-gold text-sm md:text-base font-bold">{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Cultural Stories Section */}
        <section className="px-4 py-8 md:py-16 mb-4">
          <h3 className="text-2xl md:text-4xl font-display font-extrabold mb-8 text-slate-100">Cultural Stories</h3>
          <div className="relative overflow-hidden rounded-2xl bg-charcoal aspect-video group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(22, 29, 21, 0.8), transparent), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4c_sSKSbgU6OWw_ijRu4dljbYIfpv8C3Eo0UXJTdrO86m-u5MtM1-Hq0FCsbQRowfuEk4BdoAW8sCX8N7TJXgMkl5ZykZdn_jxm7W3y67hSI38--ZDuY0PuBNZpTp8wvgXwy8C1GPFfsBnE7Jf0MXhbTgvAF5t57ziJFx4ZUyekd5uieJB2hI7oI1yjo2h7T3yVx9op_2-UR81oGMWXv2i2YxtK082569Jqf26DJbI2skg9g5ydmbHXYSdrW_auHZRRfFIFn3Y129")` 
              }}
            />
            <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-center">
              <p className="text-accent-gold text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-4">Heritage</p>
              <h4 className="text-3xl md:text-6xl font-display font-extrabold text-white mb-4 leading-tight">The Streets are<br/>the Source</h4>
              <p className="text-slate-300 text-sm md:text-lg max-w-md leading-relaxed">
                Discover the roots of the Spaza aesthetic in the heart of Orlando West. A journey through the textures of the city.
              </p>
              <button className="mt-8 text-accent-gold text-sm md:text-base font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
                READ THE STORY <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (Desktop) */}
      <footer className="hidden md:block bg-charcoal/50 border-t border-white/5 py-20 px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-12">
          <div className="col-span-2">
            <Logo />
            <p className="mt-6 text-slate-400 max-w-sm leading-relaxed">
              TGS is a cultural platform dedicated to the preservation and evolution of street culture. Stocked with style, rooted in heritage.
            </p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h5>
            <ul className="flex flex-col gap-4 text-slate-400 text-sm">
              {['Shop All', 'New Drops', 'Stories', 'Heritage', 'Contact'].map(link => (
                <li key={link} className="hover:text-accent-gold cursor-pointer transition-colors">{link}</li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h5>
            <p className="text-slate-400 text-sm mb-4">Join the Spaza community for early access.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-accent-gold" />
              <button className="bg-accent-gold text-background-dark px-4 py-2 rounded-lg font-bold text-sm">JOIN</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex flex-col">
        <div className="flex gap-2 border-t border-primary/20 bg-background-dark/95 backdrop-blur-xl px-4 pb-6 pt-3">
          <NavItem icon={<Home className="w-6 h-6" />} label="Home" active />
          <NavItem icon={<ShoppingBag className="w-6 h-6" />} label="Shop" />
          <NavItem icon={<BookOpen className="w-6 h-6" />} label="Stories" />
          <NavItem icon={<User className="w-6 h-6" />} label="Profile" />
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-4 group cursor-pointer">
      <div className="relative h-14 md:h-20 w-auto overflow-hidden">
        <img 
          src="https://raw.githubusercontent.com/Singhx34/screenshottgs/main/tgs%20background%20removed.png" 
          alt="TGS Logo" 
          className="h-full w-auto object-contain transition-transform group-hover:scale-110 drop-shadow-[0_0_15px_rgba(255,239,0,0.3)]"
          referrerPolicy="no-referrer"
        />
      </div>
      <span className="hidden sm:block text-2xl font-display font-black tracking-tighter text-slate-100 italic group-hover:text-accent-gold transition-colors">
        THE SPAZA
      </span>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a 
      className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${active ? 'text-accent-gold' : 'text-slate-400 hover:text-slate-200'}`} 
      href="#"
    >
      <div className="flex h-8 items-center justify-center">
        {icon}
      </div>
      <p className={`text-[10px] leading-normal tracking-wide uppercase ${active ? 'font-bold' : 'font-medium'}`}>
        {label}
      </p>
    </a>
  );
}
