import { Container, Row, Col, Badge } from 'react-bootstrap';
import { 
  FaCheckCircle, 
  FaEye, 
  FaGlobe, 
  FaChartLine, 
  FaHistory, 
  FaUsers, 
  FaAward,
  FaLightbulb,
  FaShieldAlt,
  FaStar,
  FaRegClock
} from 'react-icons/fa';
import { useState } from 'react';

const AboutSection = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const milestones = [
    { year: "1993", title: "Founded", description: "Started operations in Addis Ababa" },
    { year: "2005", title: "Expansion", description: "Expanded to 10+ regions" },
    { year: "2015", title: "Modernization", description: "Upgraded manufacturing facility" },
    { year: "2023", title: "Leadership", description: "Industry leader in Ethiopia" }
  ];

  const features = [
    {
      icon: <FaCheckCircle />,
      title: "State-of-the-Art Manufacturing",
      description: "World's leading ophthalmic and precision optics manufacturing equipment"
    },
    {
      icon: <FaEye />,
      title: "Widest Range of Lenses",
      description: "From entry-level products to high-end branded solutions"
    },
    {
      icon: <FaGlobe />,
      title: "National Coverage",
      description: "Serving eye clinics, optical shops, hospitals and NGOs across Ethiopia"
    },
    {
      icon: <FaChartLine />,
      title: "Continuous Growth",
      description: "Two decades of excellence and innovation in optical solutions"
    }
  ];

  const stats = [
    { value: "30+", label: "Years Experience", icon: <FaHistory /> },
    { value: "5000+", label: "Clients Served", icon: <FaUsers /> },
    { value: "50+", label: "Products", icon: <FaAward /> },
    { value: "99%", label: "Satisfaction", icon: <FaStar /> }
  ];

  return (
    <section id="about" className="about-section py-4 py-lg-5">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-6">
          <Badge 
            bg="primary" 
            className="mb-3 px-3 px-lg-4 py-2 fs-6 rounded-pill"
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
          >
            Our Story
          </Badge>
          <h2 className="display-5 display-lg-4 fw-light mb-3">
            About <span style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Sun Optical Technologies</span>
          </h2>
          <p className="lead text-muted mx-auto px-2 px-lg-0" style={{ maxWidth: '800px' }}>
            Pioneering eye care excellence in Ethiopia since 1993, blending advanced 
            technology with compassionate service to deliver exceptional vision solutions.
          </p>
        </div>

        <Row className="align-items-center g-4 g-lg-5 mb-5 mb-lg-6">
          {/* Image/Video Section */}
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="about-image-container rounded-4 overflow-hidden shadow-lg position-relative">
              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
                   style={{ background: 'rgba(0, 0, 0, 0.05)' }}>
                <div className="text-center p-4 p-lg-5">
                  <div className="mb-4">
                    <div className="icon-circle d-inline-flex align-items-center justify-content-center mb-3">
                      <FaRegClock size={30} className="d-lg-none" />
                      <FaRegClock size={40} className="d-none d-lg-block" />
                    </div>
                    <h3 className="text-dark mb-2 fs-4 fs-lg-3">Since 1993</h3>
                    <p className="text-muted fs-6 fs-lg-5">Three Decades of Excellence</p>
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Modern Optical Laboratory"
                    className="rounded-3 shadow img-fluid"
                    style={{ 
                      maxHeight: '200px',
                      width: '100%', 
                      objectFit: 'cover' 
                    }}
                  />
                </div>
              </div>
              
              {/* Floating Elements - Desktop Only */}
              <div className="d-none d-lg-block">
                <div className="floating-badge badge-1">
                  <FaAward className="me-2" />
                  <span>Quality Certified</span>
                </div>
                <div className="floating-badge badge-2">
                  <FaLightbulb className="me-2" />
                  <span>Innovative</span>
                </div>
                <div className="floating-badge badge-3">
                  <FaShieldAlt className="me-2" />
                  <span>Trusted</span>
                </div>
              </div>
            </div>
            
            {/* Mobile Badges - Below Image */}
            <div className="d-block d-lg-none mt-4">
              <Row className="g-3 justify-content-center">
                <Col xs="auto">
                  <div className="mobile-badge p-2 px-3 rounded-pill bg-white shadow-sm border d-flex align-items-center">
                    <FaAward className="me-2 text-primary" />
                    <span className="fw-medium">Quality Certified</span>
                  </div>
                </Col>
                <Col xs="auto">
                  <div className="mobile-badge p-2 px-3 rounded-pill bg-white shadow-sm border d-flex align-items-center">
                    <FaLightbulb className="me-2 text-primary" />
                    <span className="fw-medium">Innovative</span>
                  </div>
                </Col>
                <Col xs="auto">
                  <div className="mobile-badge p-2 px-3 rounded-pill bg-white shadow-sm border d-flex align-items-center">
                    <FaShieldAlt className="me-2 text-primary" />
                    <span className="fw-medium">Trusted</span>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* Content Section */}
          <Col lg={6}>
            <div className="about-content">
              <h3 className="fw-light mb-4 fs-4 fs-lg-3">
                Leading Ethiopia's Optical Revolution Since 1993
              </h3>
              <p className="text-muted mb-4 fs-6 fs-lg-5">
                Founded in 1993, Sun Optical Technologies Plc has evolved into the cornerstone 
                of Ethiopia's optics industry, masterfully blending cutting-edge eye care 
                technology with unparalleled quality service.
              </p>

              {/* Features Grid */}
              <Row className="g-3 mb-5">
                {features.map((feature, index) => (
                  <Col xs={12} sm={6} key={index}>
                    <div 
                      className="feature-card p-3 p-lg-4 rounded-4 h-100"
                      onMouseEnter={() => setHoveredFeature(index)}
                      onTouchStart={() => setHoveredFeature(index)}
                      onTouchEnd={() => setHoveredFeature(null)}
                      style={{
                        background: hoveredFeature === index 
                          ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)'
                          : '#fff',
                        border: '1px solid rgba(0, 0, 0, 0.05)',
                        transition: 'all 0.3s ease',
                        transform: hoveredFeature === index ? 'translateY(-3px)' : 'translateY(0)'
                      }}
                    >
                      <div className="d-flex align-items-start gap-3">
                        <div className="feature-icon flex-shrink-0" style={{ 
                          color: '#667eea',
                          fontSize: '20px',
                          transition: 'all 0.3s ease',
                          transform: hoveredFeature === index ? 'scale(1.1)' : 'scale(1)'
                        }}>
                          {feature.icon}
                        </div>
                        <div className="flex-grow-1">
                          <h5 className="fw-semibold mb-2 fs-6 fs-lg-5">{feature.title}</h5>
                          <p className="text-muted small mb-0 fs-6">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>

              {/* Timeline */}
              <div className="timeline-section">
                <h5 className="mb-4 fs-5">Our Journey</h5>
                <div className="timeline">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="timeline-item mb-3">
                      <div className="timeline-year fs-6">{milestone.year}</div>
                      <div className="timeline-content">
                        <h6 className="mb-1 fs-6">{milestone.title}</h6>
                        <p className="text-muted small mb-0 fs-6">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Stats Section */}
        <div className="stats-section bg-white rounded-4 shadow p-4 p-lg-5 mb-5 mb-lg-6">
          <Row className="row-cols-2 row-cols-lg-4 g-4">
            {stats.map((stat, index) => (
              <Col key={index}>
                <div className="text-center p-3">
                  <div className="stat-icon mb-3">
                    <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center" 
                         style={{ 
                           width: '60px', 
                           height: '60px',
                           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                           color: 'white'
                         }}>
                      {stat.icon}
                    </div>
                  </div>
                  <h3 
                    className="fw-bold mb-2 fs-4 fs-lg-3"
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                  >
                    {stat.value}
                  </h3>
                  <p className="text-muted text-uppercase mb-0 fs-6" style={{ letterSpacing: '1px' }}>
                    {stat.label}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* Mission & Vision */}
        <Row className="g-4">
          <Col md={6} className="mb-4 mb-md-0">
            <div className="mission-card p-4 p-lg-5 rounded-4 h-100" style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}>
              <h4 className="mb-3 fs-5 fs-lg-4">
                <FaEye className="me-2 me-lg-3" />
                Our Mission
              </h4>
              <p className="fs-6 fs-lg-5 opacity-90">
                To enhance vision and improve lives across Ethiopia by providing 
                accessible, high-quality optical solutions through innovative 
                technology and exceptional service.
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className="vision-card p-4 p-lg-5 rounded-4 h-100 bg-white shadow">
              <h4 className="mb-3 text-primary fs-5 fs-lg-4">
                <FaLightbulb className="me-2 me-lg-3" />
                Our Vision
              </h4>
              <p className="fs-6 fs-lg-5 text-muted">
                To be East Africa's leading optical solutions provider, 
                revolutionizing eye care through continuous innovation and 
                setting new standards in quality and customer service.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      <style>{`
        .about-section {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          position: relative;
          overflow: hidden;
        }

        .about-image-container {
          height: auto;
          min-height: 350px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          padding: 1rem;
        }

        @media (min-width: 992px) {
          .about-image-container {
            height: 500px;
            padding: 0;
          }
        }

        .icon-circle {
          width: 60px;
          height: 60px;
          background: white;
          border-radius: 50%;
          color: #667eea;
        }

        @media (min-width: 992px) {
          .icon-circle {
            width: 80px;
            height: 80px;
          }
        }

        /* Desktop Floating Badges - Removed from mobile */
        .floating-badge {
          position: absolute;
          background: white;
          padding: 10px 20px;
          border-radius: 25px;
          font-weight: 600;
          display: flex;
          align-items: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          animation: float 3s infinite ease-in-out;
          z-index: 10;
          border: 1px solid rgba(0, 0, 0, 0.1);
        }

        .badge-1 {
          top: 20px;
          right: 20px;
          animation-delay: 0s;
        }

        .badge-2 {
          bottom: 40px;
          left: 20px;
          animation-delay: 1s;
        }

        .badge-3 {
          bottom: 20px;
          right: 40px;
          animation-delay: 2s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* Mobile Badges - Below Image */
        .mobile-badge {
          background: white;
          font-weight: 500;
          display: flex;
          align-items: center;
          color: #374151;
          transition: all 0.3s ease;
          border: 1px solid #e5e7eb !important;
        }

        .mobile-badge:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .feature-card {
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.15) !important;
        }

        .timeline {
          position: relative;
          padding-left: 25px;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, #667eea, #764ba2);
        }

        .timeline-item {
          position: relative;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: -30px;
          top: 5px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #667eea;
          border: 3px solid white;
          box-shadow: 0 0 0 2px #667eea;
        }

        .timeline-year {
          color: #667eea;
          font-weight: 700;
          font-size: 13px;
          margin-bottom: 5px;
        }

        .mission-card, .vision-card {
          transition: transform 0.3s ease;
        }

        .mission-card:hover, .vision-card:hover {
          transform: translateY(-5px);
        }

        .rounded-4 {
          border-radius: 1rem !important;
        }

        /* Mobile-specific adjustments */
        @media (max-width: 768px) {
          .display-5 {
            font-size: 2rem;
          }
          
          .lead {
            font-size: 1rem;
          }
          
          .about-image-container img {
            max-height: 150px;
          }
          
          .timeline {
            padding-left: 20px;
          }
          
          .timeline-item::before {
            left: -25px;
            width: 8px;
            height: 8px;
          }
          
          .mobile-badge {
            font-size: 0.875rem;
            padding: 6px 12px;
          }
        }

        @media (max-width: 576px) {
          .display-5 {
            font-size: 1.75rem;
          }
          
          .lead {
            font-size: 0.95rem;
          }
          
          .feature-card {
            margin-bottom: 1rem;
          }
          
          .mission-card, .vision-card {
            margin-bottom: 1rem;
          }
          
          .stats-section .col {
            margin-bottom: 1rem;
          }
          
          .stats-section .col:last-child {
            margin-bottom: 0;
          }
          
          .mobile-badge {
            font-size: 0.8rem;
            padding: 5px 10px;
          }
        }

        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          .feature-card:hover {
            transform: none;
            box-shadow: none;
          }
          
          .feature-card:active {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
            transform: scale(0.98);
          }
          
          .mission-card:hover, .vision-card:hover {
            transform: none;
          }
        }

        /* Fix image aspect ratio on mobile */
        .about-image-container img {
          object-fit: cover;
          width: 100%;
          height: auto;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;