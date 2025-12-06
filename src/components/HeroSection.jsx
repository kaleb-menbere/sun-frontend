import { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaArrowRight, FaShieldAlt, FaAward, FaUsers, FaGlasses, FaStar, FaCheckCircle, FaShoppingBag, FaEye } from 'react-icons/fa';
import { FiChevronRight } from 'react-icons/fi';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Premium Eyewear",
      subtitle: "Curated for Your Vision",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Advanced Lenses",
      subtitle: "Clarity Redefined",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Style Meets Function",
      subtitle: "Designer Collections",
      image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const features = [
    { icon: <FaCheckCircle />, text: "Premium Materials" },
    { icon: <FaCheckCircle />, text: "Custom Fitting" },
    { icon: <FaCheckCircle />, text: "Free Consultations" },
    { icon: <FaCheckCircle />, text: "Nationwide Delivery" }
  ];

  const stats = [
    { value: "30+", label: "Years Excellence", icon: <FaAward /> },
    { value: "5K+", label: "Happy Clients", icon: <FaUsers /> },
    { value: "500+", label: "Products", icon: <FaGlasses /> },
    { value: "24/7", label: "Support", icon: <FaShieldAlt /> }
  ];

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section id="home" className="vision-store-hero">
        {/* Hero Background */}
        <div className="hero-background">
          <div className="slideshow">
            {slides.map((slide, index) => (
              <div 
                key={index}
                className={`slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            ))}
          </div>
          <div className="overlay"></div>
          <div className="gradient-overlay"></div>
        </div>

        {/* Navigation Dots */}
        <div className="slide-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <Container className="hero-content">
          <Row className="align-items-center min-vh-100">
            <Col lg={6} className="mb-5 mb-lg-0">
              {/* Logo/Brand */}
              <div className="brand-display mb-5">
                <div className="logo-circle">
                  <FaGlasses className="logo-icon" />
                </div>
                <div className="brand-text">
                  <h1 className="brand-name">Sun Optical</h1>
                  <p className="brand-tagline">Technologies Plc</p>
                </div>
              </div>

              {/* Main Content */}
              <div className="hero-main">
                <div className="slide-text">
                  <h2 className="display-1 fw-light mb-3">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="lead mb-4">
                    {slides[currentSlide].subtitle}
                  </p>
                </div>

                <p className="hero-description mb-4">
                  Ethiopia's premier optical solutions provider, blending cutting-edge 
                  technology with elegant design since 1993.
                </p>

                {/* Features */}
                <div className="features-grid mb-5">
                  {features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-icon">{feature.icon}</span>
                      <span className="feature-text">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="cta-buttons">
                  <Button 
                    variant="light" 
                    size="lg"
                    className="cta-primary me-3 mb-3"
                  >
                    <FaShoppingBag className="me-2" />
                    Shop Collection
                    <FiChevronRight className="ms-2 arrow" />
                  </Button>
                  <Button 
                    variant="outline-light" 
                    size="lg"
                    className="cta-secondary mb-3"
                  >
                    <FaEye className="me-2" />
                    Book Consultation
                  </Button>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              {/* Product Display */}
              <div className="product-display">
                <div className="product-card">
                  <div className="product-image">
                    <img 
                      src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Premium Eyewear"
                      className="img-fluid"
                    />
                  </div>
                  <div className="product-info">
                    <h5 className="product-title">Signature Collection</h5>
                    <p className="product-price">Starting at ETB 2,500</p>
                    <Button 
                      variant="dark" 
                      size="sm"
                      className="product-button"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </Col>
          </Row>

          {/* Stats Bar */}
          <div className="stats-bar">
            <Row>
              {stats.map((stat, index) => (
                <Col md={3} key={index} className="stat-col">
                  <div className="stat-item">
                    <div className="stat-icon-wrapper">
                      {stat.icon}
                    </div>
                    <div className="stat-content">
                      <h3 className="stat-value">{stat.value}</h3>
                      <p className="stat-label">{stat.label}</p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>

      {/* Custom CSS */}
      <style jsx>{`
        .vision-store-hero {
          position: relative;
          color: white;
          min-height: 100vh;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .slideshow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .slide {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
          filter: brightness(0.7);
        }

        .slide.active {
          opacity: 1;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
        }

        .gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.8) 0%,
            rgba(0, 0, 0, 0.3) 50%,
            rgba(0, 0, 0, 0.8) 100%
          );
        }

        .slide-dots {
          position: absolute;
          bottom: 100px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
          z-index: 3;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.5);
          background: transparent;
          padding: 0;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: white;
          transform: scale(1.2);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          padding-top: 80px;
        }

        .brand-display {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .logo-circle {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .logo-icon {
          font-size: 28px;
          color: white;
        }

        .brand-name {
          font-size: 2.5rem;
          font-weight: 300;
          letter-spacing: 2px;
          margin: 0;
          color: white;
        }

        .brand-tagline {
          font-size: 0.9rem;
          letter-spacing: 8px;
          text-transform: uppercase;
          opacity: 0.8;
          margin: 5px 0 0 0;
          color: white;
        }

        .hero-main {
          margin-top: 40px;
        }

        .slide-text h2 {
          font-size: 4.5rem;
          font-weight: 300;
          line-height: 1.1;
          margin-bottom: 20px;
          color: white;
        }

        .slide-text .lead {
          font-size: 1.5rem;
          font-weight: 300;
          opacity: 0.9;
          color: white;
        }

        .hero-description {
          font-size: 1.1rem;
          line-height: 1.6;
          max-width: 500px;
          opacity: 0.8;
          color: white;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          max-width: 400px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: white;
        }

        .feature-icon {
          color: #00d4ff;
          font-size: 14px;
        }

        .feature-text {
          font-size: 0.95rem;
          color: white;
        }

        .cta-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 40px;
        }

        .cta-primary {
          background: white;
          color: black;
          border: none;
          border-radius: 30px;
          padding: 15px 30px;
          font-weight: 500;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }

        .cta-primary:hover {
          background: #f8f9fa;
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .cta-secondary {
          background: transparent;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 30px;
          padding: 15px 30px;
          font-weight: 500;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }

        .cta-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
          transform: translateY(-2px);
        }

        .arrow {
          transition: transform 0.3s ease;
        }

        .cta-primary:hover .arrow {
          transform: translateX(5px);
        }

        .product-display {
          position: relative;
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .product-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
          transition: all 0.5s ease;
        }

        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 35px 60px rgba(0, 0, 0, 0.4);
        }

        .product-image {
          height: 300px;
          overflow: hidden;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

        .product-info {
          padding: 25px;
          background: rgba(255, 255, 255, 0.05);
        }

        .product-title {
          font-size: 1.3rem;
          font-weight: 500;
          margin-bottom: 5px;
          color: white;
        }

        .product-price {
          font-size: 1rem;
          opacity: 0.8;
          margin-bottom: 15px;
          color: white;
        }

        .product-button {
          background: black;
          border: none;
          border-radius: 25px;
          padding: 8px 25px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .product-button:hover {
          background: #333;
          transform: translateY(-2px);
        }

        .stats-bar {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 40px;
          margin-top: 80px;
          position: relative;
          z-index: 2;
        }

        .stat-col {
          padding: 0 20px;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 20px;
          color: white;
        }

        .stat-icon-wrapper {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 300;
          margin: 0;
          color: white;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.8;
          margin: 5px 0 0 0;
          color: white;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 3;
        }

        .scroll-text {
          font-size: 0.8rem;
          letter-spacing: 2px;
          margin-bottom: 10px;
          opacity: 0.6;
          color: white;
        }

        .scroll-line {
          width: 1px;
          height: 50px;
          background: linear-gradient(to bottom, white, transparent);
          animation: scroll 2s infinite;
        }

        @keyframes scroll {
          0% { height: 50px; opacity: 1; }
          100% { height: 0; opacity: 0; }
        }

        @media (max-width: 768px) {
          .slide-text h2 {
            font-size: 3rem;
          }
          
          .brand-display {
            justify-content: center;
            text-align: center;
            flex-direction: column;
            gap: 10px;
          }
          
          .product-display {
            margin-top: 40px;
          }
          
          .stats-bar {
            padding: 20px;
            margin-top: 40px;
          }
          
          .stat-item {
            flex-direction: column;
            text-align: center;
            gap: 10px;
            margin-bottom: 20px;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default HeroSection;