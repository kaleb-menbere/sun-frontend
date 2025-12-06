import { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { 
  FaHandshake, 
  FaRocket, 
  FaGlobe, 
  FaAward, 
  FaChartLine, 
  FaUsers,
  FaShieldAlt,
  FaLightbulb,
  FaExchangeAlt,
  FaCogs,
  FaIndustry,
  FaRegGem
} from 'react-icons/fa';

const PartnershipSection = () => {
  const [activeBenefit, setActiveBenefit] = useState(0);

  const partnershipInfo = {
    year: "2017",
    title: "Strategic Partnership",
    description: "A historical milestone that transformed Ethiopia's optical industry landscape",
    details: "Our strategic alliance with global optical leaders marked a turning point in delivering world-class vision solutions across Ethiopia."
  };

  const benefits = [
    {
      icon: <FaRocket />,
      title: "Enhanced Product Range",
      description: "Significantly expanded our lens collection covering all market segments from basic to premium solutions",
      details: "Added 200+ new product variants to our catalog"
    },
    {
      icon: <FaAward />,
      title: "Higher Quality Standards",
      description: "Implemented international quality benchmarks and premium manufacturing processes",
      details: "ISO 9001:2015 certified quality management"
    },
    {
      icon: <FaGlobe />,
      title: "Global Expertise",
      description: "Direct access to world-leading optical technology and international best practices",
      details: "Collaboration with 5+ global optical companies"
    },
    {
      icon: <FaChartLine />,
      title: "Market Growth",
      description: "Enabled rapid expansion and increased market penetration across all regions",
      details: "300% growth in regional coverage"
    }
  ];

  const achievements = [
    { value: "200+", label: "New Products", icon: <FaRegGem /> },
    { value: "50%", label: "Cost Reduction", icon: <FaExchangeAlt /> },
    { value: "2x", label: "Quality Improvement", icon: <FaCogs /> },
    { value: "100+", label: "New Clients", icon: <FaUsers /> }
  ];

  return (
    <section id="partnership" className="partnership-section py-5">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-6">
          <div className="year-badge mb-3 mb-lg-4">
            <Badge 
              bg="primary" 
              className="year-text px-4 py-2 fs-5 fs-lg-4 rounded-pill"
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none'
              }}
            >
              {partnershipInfo.year}
            </Badge>
          </div>
          <h2 className="display-5 display-lg-3 fw-light mb-3">
            Strategic <span style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Partnership</span>
          </h2>
          <p className="lead text-muted mx-auto px-3 px-lg-0" style={{ maxWidth: '700px' }}>
            {partnershipInfo.description}
          </p>
        </div>

        <Row className="align-items-center g-4 g-lg-5 mb-5 mb-lg-6">
          {/* Partnership Showcase */}
          <Col lg={5} className="mb-5 mb-lg-0">
            <div className="partnership-showcase position-relative">
              <div className="main-card p-4 p-lg-5 rounded-4 shadow-lg" style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Decorative elements */}
                <div className="position-absolute top-0 start-0 w-100 h-100" 
                     style={{ 
                       background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                       zIndex: 1
                     }}>
                </div>
                
                <div className="position-relative z-2">
                  <div className="icon-container mb-3 mb-lg-4">
                    <div className="handshake-icon">
                      <FaHandshake size={60} className="d-lg-none" />
                      <FaHandshake size={80} className="d-none d-lg-block" />
                    </div>
                  </div>
                  
                  <h3 className="mb-3 fw-light fs-4 fs-lg-3">World-Leading Partnership</h3>
                  <p className="mb-4 opacity-90 fs-6 fs-lg-5">
                    {partnershipInfo.details}
                  </p>
                  
                  <div className="partners-logos mt-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 gap-lg-4">
                      <div className="partner-logo">🌍</div>
                      <div className="partner-logo">🔬</div>
                      <div className="partner-logo">👁️</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Cards - Mobile Stacked */}
              <div className="d-none d-lg-block">
                <div className="floating-card card-1">
                  <FaIndustry className="me-2" />
                  <span>Global Standards</span>
                </div>
                <div className="floating-card card-2">
                  <FaShieldAlt className="me-2" />
                  <span>Quality Assured</span>
                </div>
                <div className="floating-card card-3">
                  <FaLightbulb className="me-2" />
                  <span>Innovation</span>
                </div>
              </div>
              
              {/* Mobile Floating Cards - Stacked */}
              <div className="d-block d-lg-none mt-3">
                <Row className="g-2">
                  <Col xs={12}>
                    <div className="floating-card-mobile p-3 rounded-pill bg-white shadow-sm text-center">
                      <FaIndustry className="me-2" />
                      <span>Global Standards</span>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <div className="floating-card-mobile p-3 rounded-pill bg-white shadow-sm text-center">
                      <FaShieldAlt className="me-2" />
                      <span>Quality Assured</span>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <div className="floating-card-mobile p-3 rounded-pill bg-white shadow-sm text-center">
                      <FaLightbulb className="me-2" />
                      <span>Innovation</span>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </Col>

          {/* Benefits Section */}
          <Col lg={7}>
            <div className="benefits-section">
              <h3 className="mb-3 mb-lg-4 fw-light fs-4">Partnership Benefits</h3>
              
              <div className="benefits-grid mb-4 mb-lg-5">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className={`benefit-card p-3 p-lg-4 rounded-4 mb-3 ${activeBenefit === index ? 'active' : ''}`}
                    onMouseEnter={() => setActiveBenefit(index)}
                    onTouchStart={() => setActiveBenefit(index)}
                    style={{
                      background: activeBenefit === index 
                        ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)'
                        : '#fff',
                      border: '1px solid rgba(0, 0, 0, 0.05)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                  >
                    <div className="d-flex align-items-start gap-3">
                      <div className="benefit-icon flex-shrink-0" style={{
                        color: '#667eea',
                        fontSize: '20px',
                        transition: 'all 0.3s ease',
                        transform: activeBenefit === index ? 'scale(1.2)' : 'scale(1)'
                      }}>
                        {benefit.icon}
                      </div>
                      <div className="flex-grow-1">
                        <h5 className="fw-semibold mb-2 fs-6 fs-lg-5">{benefit.title}</h5>
                        <p className="text-muted mb-2 small fs-6">{benefit.description}</p>
                        <Badge 
                          bg="light" 
                          text="primary" 
                          className="px-3 py-1 fs-6"
                          style={{ borderRadius: '15px' }}
                        >
                          {benefit.details}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div className="achievements-section">
                <h4 className="mb-3 mb-lg-4 fs-5">Key Achievements</h4>
                <Row className="g-2 g-lg-3">
                  {achievements.map((achievement, index) => (
                    <Col xs={6} md={3} key={index}>
                      <div className="achievement-card p-2 p-lg-3 text-center rounded-4 bg-white shadow-sm h-100">
                        <div className="achievement-icon mb-2">
                          <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                               style={{ 
                                 width: '40px', 
                                 height: '40px',
                                 background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                                 color: '#667eea'
                               }}>
                            {achievement.icon}
                          </div>
                        </div>
                        <h5 
                          className="fw-bold mb-1 fs-5 fs-lg-4"
                          style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                          }}
                        >
                          {achievement.value}
                        </h5>
                        <p className="text-muted small mb-0 fs-6">{achievement.label}</p>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </div>
          </Col>
        </Row>

        {/* Timeline & Impact */}
        <div className="impact-section bg-white rounded-4 shadow p-3 p-lg-5 mb-4 mb-lg-6">
          <Row className="g-3 g-lg-4">
            <Col lg={4} className="mb-3 mb-lg-0">
              <div className="text-center p-3 p-lg-4 h-100">
                <div className="impact-icon mb-2 mb-lg-3">
                  <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                       style={{ 
                         width: '60px', 
                         height: '60px',
                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                         color: 'white'
                       }}>
                    <FaUsers size={20} className="d-lg-none" />
                    <FaUsers size={30} className="d-none d-lg-block" />
                  </div>
                </div>
                <h4 className="mb-2 fs-5 fs-lg-4">Expanded Reach</h4>
                <p className="text-muted mb-0 small fs-6">
                  Reached underserved communities across all Ethiopian regions
                </p>
              </div>
            </Col>
            <Col lg={4} className="mb-3 mb-lg-0">
              <div className="text-center p-3 p-lg-4 h-100">
                <div className="impact-icon mb-2 mb-lg-3">
                  <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                       style={{ 
                         width: '60px', 
                         height: '60px',
                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                         color: 'white'
                       }}>
                    <FaShieldAlt size={20} className="d-lg-none" />
                    <FaShieldAlt size={30} className="d-none d-lg-block" />
                  </div>
                </div>
                <h4 className="mb-2 fs-5 fs-lg-4">Quality Assurance</h4>
                <p className="text-muted mb-0 small fs-6">
                  Implemented international quality standards in all processes
                </p>
              </div>
            </Col>
            <Col lg={4}>
              <div className="text-center p-3 p-lg-4 h-100">
                <div className="impact-icon mb-2 mb-lg-3">
                  <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                       style={{ 
                         width: '60px', 
                         height: '60px',
                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                         color: 'white'
                       }}>
                    <FaLightbulb size={20} className="d-lg-none" />
                    <FaLightbulb size={30} className="d-none d-lg-block" />
                  </div>
                </div>
                <h4 className="mb-2 fs-5 fs-lg-4">Innovation Hub</h4>
                <p className="text-muted mb-0 small fs-6">
                  Became Ethiopia's center for optical technology innovation
                </p>
              </div>
            </Col>
          </Row>
        </div>

        {/* Future Vision */}
        <div className="future-vision rounded-4 p-4 p-lg-5 text-white" style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
        }}>
          <Row className="align-items-center">
            <Col lg={8} className="mb-4 mb-lg-0">
              <h3 className="fw-light mb-3 fs-4 fs-lg-3">Looking Ahead</h3>
              <p className="opacity-90 mb-0 fs-6 fs-lg-5">
                This partnership continues to drive innovation and excellence in eye care across Ethiopia. 
                We're committed to bringing the latest optical technologies and solutions to improve vision 
                and quality of life for all Ethiopians.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end text-center">
              <div className="future-icon d-inline-block">
                <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                     style={{ 
                       width: '80px', 
                       height: '80px',
                       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                       color: 'white'
                     }}>
                  <FaGlobe size={30} className="d-lg-none" />
                  <FaGlobe size={40} className="d-none d-lg-block" />
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>

      <style>{`
        .partnership-section {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
        }

        .year-badge {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .year-text {
          font-weight: 700;
          letter-spacing: 1px;
        }

        .handshake-icon {
          animation: handshake 3s infinite ease-in-out;
          color: white;
        }

        @keyframes handshake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }

        /* Desktop Floating Cards */
        .floating-card {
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
          white-space: nowrap;
        }

        .card-1 {
          top: -20px;
          right: -20px;
          animation-delay: 0s;
        }

        .card-2 {
          bottom: 40px;
          left: -30px;
          animation-delay: 1s;
        }

        .card-3 {
          bottom: -20px;
          right: 30px;
          animation-delay: 2s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* Mobile Floating Cards */
        .floating-card-mobile {
          background: white;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #667eea;
          transition: all 0.3s ease;
        }

        .floating-card-mobile:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .partner-logo {
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.2);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
        }

        @media (min-width: 992px) {
          .partner-logo {
            font-size: 2rem;
            width: 60px;
            height: 60px;
          }
        }

        .benefit-card {
          transition: all 0.3s ease;
        }

        .benefit-card:hover {
          box-shadow: 0 15px 30px rgba(102, 126, 234, 0.15) !important;
          transform: translateX(5px);
        }

        .benefit-card.active {
          border-left: 4px solid #667eea;
          transform: translateX(5px);
        }

        .achievement-card {
          transition: all 0.3s ease;
        }

        .achievement-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
        }

        .impact-section {
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .future-vision {
          transition: transform 0.3s ease;
        }

        .future-vision:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .mb-6 {
          margin-bottom: 4rem !important;
        }

        .rounded-4 {
          border-radius: 1rem !important;
        }

        /* Mobile-specific fixes */
        @media (max-width: 768px) {
          .display-5 {
            font-size: 2rem;
          }
          
          .main-card {
            margin-bottom: 1rem;
          }
          
          .benefit-card {
            margin-bottom: 1rem;
          }
          
          .achievement-card {
            margin-bottom: 0.5rem;
          }
          
          .impact-section .col-lg-4 {
            margin-bottom: 1rem;
          }
          
          .impact-section .col-lg-4:last-child {
            margin-bottom: 0;
          }
        }

        @media (max-width: 576px) {
          .display-5 {
            font-size: 1.75rem;
          }
          
          .lead {
            font-size: 1rem;
          }
          
          .partner-logo {
            width: 40px;
            height: 40px;
            font-size: 1.25rem;
          }
        }

        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          .benefit-card:hover {
            transform: none;
            box-shadow: none;
          }
          
          .benefit-card.active {
            transform: none;
          }
          
          .benefit-card:active {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
          }
        }
      `}</style>
    </section>
  );
};

export default PartnershipSection;