import { useState, useEffect } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaShoppingBag, FaUser, FaSearch } from 'react-icons/fa';
import { HiMenu, HiX, HiChevronDown } from 'react-icons/hi';

const Header = () => {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { 
      name: 'Products', 
      href: '#products',
      dropdown: [
        'Eyewear Collection',
        'Prescription Lenses',
        'Designer Frames',
        'Sunglasses',
        'Accessories'
      ]
    },
    { name: 'Services', href: '#services' },
    { name: 'Partnership', href: '#partnership' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="top-info-bar">
        <Container>
          <div className="info-content">
            <div className="info-items">
              <div className="info-item">
                <FaPhone className="info-icon" />
                <span>+251 911 220 004</span>
              </div>
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <span>info@sunoptical.com</span>
              </div>
              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>
            <div className="info-actions">
              <button className="info-action">
                Free Consultation
              </button>
              <div className="language-selector">
                <span>EN</span>
                <HiChevronDown />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
        <Container>
          <div className="header-content">
            {/* Logo */}
            <div className="logo-section">
              <div className="logo-wrapper">
                <div className="logo">
                  <div className="logo-icon">👓</div>
                  <div className="logo-text">
                    <h1>Sun Optical</h1>
                    <p>Technologies Plc</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              <ul className="nav-list">
                {navItems.map((item, index) => (
                  <li 
                    key={item.name}
                    className="nav-item"
                    onMouseEnter={() => item.dropdown && setActiveMenu(index)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <a 
                      href={item.href} 
                      className="nav-link"
                    >
                      {item.name}
                      {item.dropdown && <HiChevronDown className="chevron" />}
                    </a>
                    
                    {/* Dropdown Menu */}
                    {item.dropdown && activeMenu === index && (
                      <div className="dropdown-menu">
                        {item.dropdown.map((dropdownItem, idx) => (
                          <a 
                            key={idx}
                            href="#" 
                            className="dropdown-item"
                          >
                            {dropdownItem}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Header Actions */}
            <div className="header-actions">
              <button className="action-btn search-btn">
                <FaSearch />
              </button>
              <button className="action-btn cart-btn">
                <FaShoppingBag />
                <span className="cart-badge">3</span>
              </button>
              <button className="action-btn user-btn">
                <FaUser />
              </button>
              <button className="cta-button">
                Book Now
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="mobile-toggle"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </Container>

        {/* Mobile Navigation */}
        {expanded && (
          <div className="mobile-nav">
            <Container>
              <div className="mobile-nav-content">
                <ul className="mobile-nav-list">
                  {navItems.map((item, index) => (
                    <li key={item.name} className="mobile-nav-item">
                      <a 
                        href={item.href} 
                        className="mobile-nav-link"
                        onClick={() => setExpanded(false)}
                      >
                        {item.name}
                      </a>
                      {item.dropdown && (
                        <div className="mobile-dropdown">
                          {item.dropdown.map((dropdownItem, idx) => (
                            <a 
                              key={idx}
                              href="#" 
                              className="mobile-dropdown-item"
                              onClick={() => setExpanded(false)}
                            >
                              {dropdownItem}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                
                <div className="mobile-actions">
                  <div className="mobile-info">
                    <div className="mobile-info-item">
                      <FaPhone />
                      <span>+251 911 220 004</span>
                    </div>
                    <div className="mobile-info-item">
                      <FaEnvelope />
                      <span>info@sunoptical.com</span>
                    </div>
                    <div className="mobile-info-item">
                      <FaMapMarkerAlt />
                      <span>Addis Ababa, Ethiopia</span>
                    </div>
                  </div>
                  
                  <div className="mobile-buttons">
                    <button className="btn-primary">
                      Book Consultation
                    </button>
                    <button className="btn-outline">
                      Shop Collection
                    </button>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        )}
      </header>

      <style jsx>{`
        .top-info-bar {
          background: #1a1a1a;
          color: #fff;
          padding: 10px 0;
          font-size: 14px;
        }

        .info-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .info-items {
          display: flex;
          gap: 30px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .info-icon {
          color: #667eea;
          font-size: 14px;
        }

        .info-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .info-action {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .info-action:hover {
          border-color: #667eea;
          background: rgba(102, 126, 234, 0.1);
        }

        .language-selector {
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          font-size: 13px;
        }

        .main-header {
          background: white;
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .main-header.scrolled {
          box-shadow: 0 5px 30px rgba(0, 0, 0, 0.1);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 0;
        }

        .logo-section {
          flex: 0 0 auto;
        }

        .logo-wrapper {
          display: flex;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 15px;
          text-decoration: none;
        }

        .logo-icon {
          font-size: 32px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .logo-text h1 {
          font-size: 24px;
          font-weight: 600;
          margin: 0;
          color: #1a1a1a;
          letter-spacing: -0.5px;
        }

        .logo-text p {
          font-size: 12px;
          color: #666;
          margin: 0;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .desktop-nav {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .nav-list {
          display: flex;
          gap: 5px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          color: #333;
          text-decoration: none;
          padding: 15px 20px;
          display: flex;
          align-items: center;
          gap: 5px;
          font-weight: 500;
          font-size: 15px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: #667eea;
          background: rgba(102, 126, 234, 0.05);
        }

        .chevron {
          font-size: 16px;
          transition: transform 0.3s ease;
        }

        .nav-item:hover .chevron {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          background: white;
          min-width: 200px;
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          padding: 10px 0;
          opacity: 0;
          visibility: hidden;
          transform: translateY(10px);
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .nav-item:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 12px 24px;
          color: #555;
          text-decoration: none;
          font-size: 14px;
          transition: all 0.2s ease;
        }

        .dropdown-item:hover {
          background: rgba(102, 126, 234, 0.05);
          color: #667eea;
          padding-left: 28px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .action-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid #e5e7eb;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #555;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .action-btn:hover {
          background: #f8fafc;
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
        }

        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #ef4444;
          color: white;
          font-size: 11px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cta-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 24px;
          color: #333;
          cursor: pointer;
          padding: 5px;
        }

        .mobile-nav {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border-top: 1px solid #e5e7eb;
          max-height: calc(100vh - 100px);
          overflow-y: auto;
        }

        .mobile-nav-content {
          padding: 20px 0;
        }

        .mobile-nav-list {
          list-style: none;
          margin: 0 0 30px 0;
          padding: 0;
        }

        .mobile-nav-item {
          border-bottom: 1px solid #e5e7eb;
        }

        .mobile-nav-link {
          display: block;
          padding: 15px 0;
          color: #333;
          text-decoration: none;
          font-weight: 500;
          font-size: 16px;
        }

        .mobile-dropdown {
          padding-left: 20px;
          padding-bottom: 10px;
        }

        .mobile-dropdown-item {
          display: block;
          padding: 10px 0;
          color: #666;
          text-decoration: none;
          font-size: 14px;
        }

        .mobile-actions {
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
        }

        .mobile-info {
          margin-bottom: 20px;
        }

        .mobile-info-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 0;
          color: #666;
          font-size: 14px;
        }

        .mobile-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .btn-primary, .btn-outline {
          padding: 14px 20px;
          border-radius: 8px;
          font-weight: 500;
          font-size: 15px;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }

        .btn-outline {
          background: white;
          color: #333;
          border: 2px solid #e5e7eb;
        }

        .btn-outline:hover {
          border-color: #667eea;
          color: #667eea;
        }

        @media (max-width: 1200px) {
          .nav-list {
            gap: 0;
          }
          
          .nav-link {
            padding: 15px 15px;
          }
        }

        @media (max-width: 992px) {
          .desktop-nav, .header-actions {
            display: none;
          }
          
          .mobile-toggle {
            display: block;
          }
          
          .info-items {
            gap: 15px;
          }
          
          .info-item span {
            font-size: 12px;
          }
        }

        @media (max-width: 768px) {
          .top-info-bar {
            display: none;
          }
          
          .logo-text h1 {
            font-size: 20px;
          }
          
          .logo-icon {
            width: 40px;
            height: 40px;
            font-size: 24px;
          }
        }

        @media (max-width: 576px) {
          .header-content {
            padding: 15px 0;
          }
          
          .logo-text h1 {
            font-size: 18px;
          }
          
          .logo-text p {
            font-size: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default Header;