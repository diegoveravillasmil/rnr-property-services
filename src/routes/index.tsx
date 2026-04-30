import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, Mail, MapPin, Menu, Phone, Star, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const submitRequest = useMutation(api.contact.submitRequest)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('submitting')
    const formData = new FormData(e.currentTarget)
    try {
      await submitRequest({
        name: formData.get('name') as string,
        phone: formData.get('phone') as string,
        email: formData.get('email') as string,
        service: formData.get('service') as string,
        message: formData.get('message') as string,
      })
      setFormStatus('success')
    } catch (error) {
      console.error(error)
      setFormStatus('idle')
    }
  }

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  }

  return (
    <div className="bg-brand-charcoal text-brand-white selection:bg-brand-blue selection:text-white">
      {/* Nav */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-charcoal/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-3xl font-bebas leading-none tracking-tight">RNR</span>
            <span className="text-[10px] text-brand-blue font-bold uppercase tracking-[0.2em] leading-none">Property Services</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#services" className="hover:text-brand-blue transition-colors">Services</a>
            <a href="#about" className="hover:text-brand-blue transition-colors">About</a>
            <a href="#reviews" className="hover:text-brand-blue transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-brand-blue transition-colors">Contact</a>
            <a href="#contact" className="border-2 border-brand-blue px-6 py-2 rounded-sm hover:bg-brand-blue transition-all duration-300">
              Get a Free Quote
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[60] bg-brand-charcoal transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-8">
          <button onClick={() => setIsMenuOpen(false)}>
            <X className="w-10 h-10" />
          </button>
        </div>
        <div className="flex flex-col items-center gap-8 text-3xl font-bebas pt-12">
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-brand-blue px-8 py-3">Get a Quote</a>
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600" 
            className="w-full h-full object-cover" 
            alt="Pressure Washing"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-9xl font-bebas mb-6 leading-none"
          >
            Pressure Washing. <br/> <span className="text-brand-blue">Done Right.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 text-gray-300"
          >
            Professional exterior cleaning for driveways, homes, patios & commercial properties across the BCS area and beyond.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <a href="#contact" className="bg-brand-blue text-white px-10 py-4 text-xl font-bebas hover:scale-105 transition-transform">
              Get a Free Quote
            </a>
            <a href="#services" className="border-2 border-white/50 px-10 py-4 text-xl font-bebas hover:bg-white hover:text-brand-charcoal transition-all">
              See Our Work
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="bg-brand-blue py-8 border-y border-brand-blue/20">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            "Free Quotes",
            "5-Star Rated",
            "Locally Owned",
            "Serving 15+ TX Cities"
          ].map((text) => (
            <div key={text} className="flex items-center justify-center gap-3 font-bebas text-xl md:text-2xl">
              <CheckCircle2 className="w-6 h-6 text-brand-charcoal" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-brand-charcoal">
        <div className="container mx-auto px-6">
          <motion.h2 {...fadeIn} className="text-5xl md:text-7xl mb-16 text-center uppercase">What We Clean</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "House Washing", desc: "Full exterior soft wash that removes dirt, mold, and mildew without damaging your home." },
              { title: "Driveway Cleaning", desc: "High-pressure concrete cleaning that brings your driveway back to life." },
              { title: "Patio & Deck Washing", desc: "Restore your outdoor living space to its original condition." },
              { title: "Commercial Pressure Washing", desc: "We handle commercial properties of all sizes. Call for a custom quote." },
              { title: "Surface Cleaning", desc: "Sidewalks, parking lots, pool decks — any flat surface cleaned to perfection." },
              { title: "Free Estimates", desc: "Not sure what you need? We'll come out, assess, and quote you for free." }
            ].map((service, i) => (
              <motion.div 
                key={service.title}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-white/5 border border-white/10 rounded-sm hover:border-brand-blue hover:shadow-[0_0_30px_rgba(30,144,255,0.2)] transition-all duration-500"
              >
                <h3 className="text-3xl mb-4 group-hover:text-brand-blue transition-colors uppercase">{service.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-black/30">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-5xl md:text-7xl mb-8 uppercase">We Treat Every Customer Like Family</h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-10">
              RNR Property Services was built on hard work, reliability, and going above and beyond on every single job. Whether it's a driveway or a full commercial property, we stay until the job is done right.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl text-brand-blue font-bebas">15+</div>
                <div className="text-sm uppercase tracking-widest text-gray-500">Cities Served</div>
              </div>
              <div>
                <div className="text-4xl text-brand-blue font-bebas">5-Star</div>
                <div className="text-sm uppercase tracking-widest text-gray-500">Rated Service</div>
              </div>
              <div>
                <div className="text-4xl text-brand-blue font-bebas">Free</div>
                <div className="text-sm uppercase tracking-widest text-gray-500">Quotes Always</div>
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeIn} className="relative aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800" 
              className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl" 
              alt="Power Washing Detail"
            />
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-blue -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-brand-charcoal">
        <div className="container mx-auto px-6">
          <motion.h2 {...fadeIn} className="text-5xl md:text-7xl mb-16 text-center uppercase">Don't Take Our Word For It</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Jessica Flowers", text: "Tyler and his crew are amazing!! Fantastic work! They stayed as late as they had to to make sure the job was done." },
              { name: "Andre Reynolds", text: "Very professional and prompt. They treat every customer as family and go above and beyond." },
              { name: "Dustin Holifield", text: "More and more impressed each time. Customer service is top tier. 10/10 recommend." }
            ].map((review, i) => (
              <motion.div 
                key={review.name}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white/5 border border-white/5 relative"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-brand-blue text-brand-blue" />)}
                </div>
                <p className="text-xl italic text-gray-300 mb-8 leading-relaxed">"{review.text}"</p>
                <div className="font-bebas text-2xl">— {review.name}</div>
                <div className="absolute top-6 right-6 text-6xl font-serif text-white/5 select-none">"</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24">
            <motion.div {...fadeIn}>
              <h2 className="text-5xl md:text-7xl mb-6 uppercase leading-tight">Get Your Free Quote Today</h2>
              <p className="text-xl text-gray-400 mb-12">
                Serving College Station, Bryan, Katy, Cypress, Huntsville & surrounding areas. Fast response guaranteed.
              </p>
              
              <div className="space-y-8">
                <a href="tel:9795711724" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-brand-blue/10 flex items-center justify-center rounded-sm group-hover:bg-brand-blue transition-colors">
                    <Phone className="w-8 h-8 text-brand-blue group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-gray-500 uppercase tracking-widest text-xs mb-1">Call Us</div>
                    <div className="text-2xl font-bebas">(979) 571-1724</div>
                  </div>
                </a>
                <a href="mailto:rnrxlife@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-brand-blue/10 flex items-center justify-center rounded-sm group-hover:bg-brand-blue transition-colors">
                    <Mail className="w-8 h-8 text-brand-blue group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-gray-500 uppercase tracking-widest text-xs mb-1">Email Us</div>
                    <div className="text-2xl font-bebas">rnrxlife@gmail.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-brand-blue/10 flex items-center justify-center rounded-sm">
                    <MapPin className="w-8 h-8 text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-gray-500 uppercase tracking-widest text-xs mb-1">Location</div>
                    <div className="text-2xl font-bebas">College Station, TX</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="bg-white/5 p-10 md:p-16 border border-white/10 rounded-sm">
              {formStatus === 'success' ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-brand-blue/20 flex items-center justify-center rounded-full mx-auto mb-8">
                    <CheckCircle2 className="w-12 h-12 text-brand-blue" />
                  </div>
                  <h3 className="text-4xl font-bebas mb-4">Request Sent!</h3>
                  <p className="text-gray-400">We'll get back to you as soon as possible.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="mt-8 text-brand-blue font-bold uppercase tracking-widest"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-500">Full Name</label>
                      <input required name="name" type="text" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-blue outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-500">Phone Number</label>
                      <input required name="phone" type="tel" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-blue outline-none transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Email Address</label>
                    <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-blue outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Service Needed</label>
                    <select required name="service" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-blue outline-none transition-colors appearance-none">
                      <option value="" className="bg-brand-charcoal">Select a service</option>
                      <option value="house" className="bg-brand-charcoal">House Washing</option>
                      <option value="driveway" className="bg-brand-charcoal">Driveway Cleaning</option>
                      <option value="patio" className="bg-brand-charcoal">Patio & Deck</option>
                      <option value="commercial" className="bg-brand-charcoal">Commercial</option>
                      <option value="other" className="bg-brand-charcoal">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Your Message</label>
                    <textarea required name="message" rows={4} className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-blue outline-none transition-colors"></textarea>
                  </div>
                  <button 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-brand-blue text-white py-5 text-xl font-bebas hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {formStatus === 'submitting' ? 'Sending...' : 'Send My Request'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-brand-charcoal border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-4xl font-bebas leading-none tracking-tight">RNR</span>
              <span className="text-xs text-brand-blue font-bold uppercase tracking-[0.2em] leading-none mb-4">Property Services</span>
              <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
                Clean Property. Happy Customer. Every Time.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 font-bebas text-xl">
              <a href="#services" className="hover:text-brand-blue transition-colors">Services</a>
              <a href="#about" className="hover:text-brand-blue transition-colors">About</a>
              <a href="#reviews" className="hover:text-brand-blue transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-brand-blue transition-colors">Contact</a>
            </div>

            <div className="text-center md:text-right">
              <div className="text-brand-blue font-bebas text-2xl mb-2">(979) 571-1724</div>
              <div className="text-gray-500 text-sm">© 2025 RNR Property Services · All Rights Reserved</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
