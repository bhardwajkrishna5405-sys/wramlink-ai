import "./App.css";
import {
  Heart,
  LayoutDashboard,
  Package,
  HandHeart,
  MapPin,
  BarChart3,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  Users,
  Truck,
  ThermometerSun,
  Menu,
} from "lucide-react";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Heart size={23} /></div>
          <div>
            <h2>WarmLink<span>AI</span></h2>
            <small>WINTER RELIEF NETWORK</small>
          </div>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          <a className="active"><LayoutDashboard /> Dashboard</a>
          <a><Package /> Resources</a>
          <a><HandHeart /> Donations</a>
          <a><MapPin /> Emergency Map</a>
          <a><BarChart3 /> Impact Analytics</a>
        </nav>

        <div className="sidebar-bottom">
          <a><Settings /> Settings</a>
          <div className="profile">
            <div className="avatar">KK</div>
            <div><strong>Welcome back!</strong><small>Community member</small></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-menu"><Menu /></div>
          <div className="search">
            <Search size={18} />
            <input placeholder="Search resources, requests..." />
          </div>
          <button className="notification"><Bell size={20} /></button>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <p className="eyebrow">THURSDAY, DECEMBER 17, 2026</p>
              <h1>Every connection brings <span>warmth.</span></h1>
              <p className="subtitle">
                Together, we can make sure no one faces winter alone.
              </p>
            </div>
            <div className="temperature">
              <ThermometerSun size={25} />
              <div><strong>Winter Relief</strong><small>Community support network</small></div>
            </div>
          </div>

          <div className="hero">
            <div>
              <span className="hero-tag">WARMTH STARTS WITH YOU</span>
              <h2>Small acts of kindness.<br />A warmer world.</h2>
              <p>Connect people in need with donors and relief organisations.</p>
              <button className="primary-btn">Explore resources <ArrowUpRight size={17} /></button>
            </div>
            <div className="hero-art"><HandHeart size={115} strokeWidth={1.1} /></div>
          </div>

          <div className="section-heading">
            <div><h2>Community impact</h2><p>Making a difference, together.</p></div>
            <span className="live">● LIVE OVERVIEW</span>
          </div>

          <div className="stats">
            <div className="stat-card">
              <div className="stat-icon purple"><Users /></div>
              <p>People helped</p><h2>1,240</h2><small>Community reach</small>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange"><Package /></div>
              <p>Resources available</p><h2>856</h2><small>Across all categories</small>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><HandHeart /></div>
              <p>Active donations</p><h2>324</h2><small>From generous donors</small>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue"><Truck /></div>
              <p>Requests fulfilled</p><h2>78%</h2><small>Fulfillment progress</small>
            </div>
          </div>

          <div className="section-heading resources-heading">
            <div><h2>How can you help?</h2><p>Choose how you want to make an impact.</p></div>
          </div>

          <div className="action-cards">
            <div className="action-card">
              <div className="action-icon orange"><HandHeart /></div>
              <h3>Request assistance</h3>
              <p>Find blankets, warm clothing, food and shelter support.</p>
              <a href="#">Get help <ArrowUpRight size={16} /></a>
            </div>
            <div className="action-card">
              <div className="action-icon green"><Heart /></div>
              <h3>Donate resources</h3>
              <p>Share essential supplies with people who need them.</p>
              <a href="#">Make a donation <ArrowUpRight size={16} /></a>
            </div>
            <div className="action-card">
              <div className="action-icon blue"><Users /></div>
              <h3>Join as an NGO</h3>
              <p>Coordinate relief efforts and help your community.</p>
              <a href="#">Join network <ArrowUpRight size={16} /></a>
            </div>
          </div>

          <footer>WarmLink AI · Connecting kindness with need.</footer>
        </section>
      </main>
    </div>
  );
}

export default App;
