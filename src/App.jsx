import './App.css'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'

function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand">Hepta</div>
        <nav className="nav-links">
          <a href="#" className="active">Home</a>
          <a href="#hotels">Hotels</a>
          <a href="#about">About Us</a>
          <a href="#gallery">Gallery</a>
          <a href="#news">News</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1 data-reveal="fade-up">Travel & Tours</h1>
        <p data-reveal="fade-up" data-reveal-delay="100">A free template-inspired layout. Explore destinations, hotels, and curated experiences around the world.</p>
        <div className="actions" data-reveal="fade-up" data-reveal-delay="200">
          <a className="btn" href="#video">Watch The Video</a>
          <a className="btn btn-outline" href="#learn">Learn More</a>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const items = [
    { title: 'Good Foods', text: 'Discover culinary journeys that celebrate local flavors.' },
    { title: 'Travel Anywhere', text: 'From beaches to mountains, plan your next escape.' },
    { title: 'Airplane', text: 'Seamless flight planning for your itinerary.' },
    { title: 'Beach Resort', text: 'Relax at handpicked seaside resorts.' },
    { title: 'Mountain Climbing', text: 'Adventures for the bold and the brave.' },
    { title: 'Hot Air Balloon', text: 'See the world from a different perspective.' },
    { title: 'Hotel Rooms', text: 'Comfort and luxury tailored to you.' },
    { title: 'Resort & Spa', text: 'Unwind and rejuvenate with premium spa experiences.' }
  ]
  return (
    <section className="features" id="hotels">
      <div className="container">
        <h2 data-reveal="fade-up">Experience Once In Your Life Time</h2>
        <p data-reveal="fade-up" data-reveal-delay="100">Curated trips and services to make your journey unforgettable.</p>
        <div className="grid">
          {items.map((it, idx) => (
            <div key={it.title} className="card" data-reveal="zoom-in" data-reveal-delay={`${(idx%4)*100}`}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const urls = [
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500534310619-ff29b25487e1?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?q=80&w=1200&auto=format&fit=crop'
  ]
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 data-reveal="fade-up">International Tour Management</h2>
        <p data-reveal="fade-up" data-reveal-delay="100">Explore our destinations and travel moments from around the globe.</p>
      </div>
      <div className="container">
        <div className="masonry" data-reveal="fade-up" data-reveal-delay="150">
          {urls.map((src, i) => (
            <img src={src} key={i} alt="Travel" loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const quotes = [
    {
      name: 'Clare Gupta',
      text: 'Far far away, behind the word mountains... there live the blind texts.'
    },
    {
      name: 'Rogie Slater',
      text: 'Separated they live in Bookmarksgrove right at the coast of the Semantics.'
    },
    {
      name: 'John Doe',
      text: 'A large language ocean of experiences awaits.'
    }
  ]
  return (
    <section className="testimonials">
      <div className="container">
        <h2 data-reveal="fade-up">Happy Customers</h2>
        <div className="grid">
          {quotes.map((q, idx) => (
            <div key={q.name} className="quote" data-reveal="fade-up" data-reveal-delay={`${idx*100}`}>
              <p>“{q.text}”</p>
              <p><strong>— {q.name}</strong></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="columns">
          <div>
            <h4>Quick Link</h4>
            <p><a href="#about">About Us</a></p>
            <p><a href="#">Terms & Conditions</a></p>
            <p><a href="#">Privacy Policy</a></p>
            <p><a href="#">Help</a></p>
            <p><a href="#hotels">Rooms</a></p>
          </div>
          <div>
            <h4>Support</h4>
            <p><a href="#contact">Our Location</a></p>
            <p><a href="#">The Hosts</a></p>
            <p><a href="#about">About</a></p>
            <p><a href="#contact">Contact</a></p>
            <p><a href="#">Restaurant</a></p>
          </div>
          <div>
            <h4>Contact Info</h4>
            <p>98 West 21th Street, Suite 721 New York NY 10016</p>
            <p>(+1) 435 3533</p>
            <p>info@example.com</p>
          </div>
          <div>
            <h4>Subscribe</h4>
            <p>Sign up for our newsletter</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" style={{padding:'10px 12px', width:'100%', borderRadius:4, border:'1px solid #333', background:'#1a1a1a', color:'#fff'}} />
            </form>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Hepta. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default function App() {
  useRevealOnScroll()
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <Gallery />
      <Testimonials />
      <Footer />
    </>
  )
}
