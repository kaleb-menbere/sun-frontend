import { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { 
  FaShieldAlt, 
  FaCertificate, 
  FaBuilding, 
  FaUsers, 
  FaCheckCircle,
  FaAward,
  FaMedal,
  FaStar,
  FaChartLine,
  FaHandshake,
  FaClipboardCheck,
  FaRegFileAlt,
  FaBalanceScale
} from 'react-icons/fa';

const AccreditationSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const accreditations = [
    {
      icon: <FaShieldAlt />,
      title: "FMHACA Accredited",
      description: "Officially accredited by The Food, Medicine and Health Care Administration and Control Authority of Ethiopia",
      badge: "Official",
      color: "#667eea"
    },
    {
      icon: <FaCertificate />,
      title: "ISO 9001:2015",
      description: "Certified Quality Management System ensuring consistent high standards",
      badge: "International",
      color: "#764ba2"
    },
    {
      icon: <FaMedal />,
      title: "Industry Certified",
      description: "Recognized as Ethiopia's leading optical solutions provider",
      badge: "National",
      color: "#f59e0b"
    }
  ];

  const certifications = [
    {
      icon: <FaClipboardCheck />,
      title: "Quality Assurance",
      description: "All products meet Ethiopian regulatory standards and international quality benchmarks",
      details: ["GMP Compliant", "Regular Audits", "Quality Control"]
    },
    {
      icon: <FaBuilding />,
      title: "Local Manufacturing",
      description: "Own production sites with advanced machinery and skilled technicians",
      details: ["State-of-the-Art Facility", "Ethiopian Workforce", "Local Production"]
    },
    {
      icon: <FaUsers />,
      title: "Industry Leadership",
      description: "Main actor in Ethiopia's optics industry with 30+ years of experience",
      details: ["Market Leader", "30+ Years Experience", "5000+ Clients"]
    },
    {
      icon: <FaChartLine />,
      title: "Continuous Improvement",
      description: "Regularly upgrading processes and technology to deliver better solutions",
      details: ["R&D Investment", "Technology Upgrades", "Process Optimization"]
    }
  ];

  const compliancePoints = [
    "Adheres to Ethiopian pharmaceutical regulations",
    "Regular quality control and batch testing",
    "Documented manufacturing processes",
    "Trained and certified staff",
    "Traceability and recall systems",
    "Cleanroom manufacturing standards"
  ];

  return (
    <section id="accreditation" className="accreditation-section py-5">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-5">
          <Badge 
            bg="primary" 
            className="mb-3 px-4 py-2 fs-6 rounded-pill"
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
          >
            Certified Excellence
          </Badge>
          <h2 className="display-4 fw-light mb-3">
            Accreditation & <span style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Recognition</span>
          </h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            Officially recognized and accredited by national and international regulatory bodies 
            for delivering quality optical solutions across Ethiopia.
          </p>
        </div>

        {/* Main Accreditation Showcase */}
        <div className="accreditation-showcase bg-white rounded-4 shadow-lg p-4 p-lg-5 mb-5">
          <Row className="align-items-center g-5">
            {/* Accreditation Badges */}
            <Col lg={5}>
              <div className="text-center">
                <div className="accreditation-icon mb-4">
                  <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                       style={{ 
                         width: '120px', 
                         height: '120px', 
                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                         color: 'white'
                       }}>
                    <FaShieldAlt size={50} />
                  </div>
                </div>
                
                <div className="accreditation-badges">
                  <h3 className="mb-4 fw-light">Officially Accredited</h3>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    {accreditations.map((acc, index) => (
                      <div 
                        key={index}
                        className="accreditation-badge p-3 rounded-4 text-center"
                        style={{ 
                          background: acc.color,
                          color: 'white',
                          minWidth: '140px',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <div className="mb-2">{acc.icon}</div>
                        <h6 className="mb-1 fw-semibold">{acc.title}</h6>
                        <Badge 
                          bg="light" 
                          text="dark"
                          className="mt-1"
                          style={{ fontSize: '0.7rem' }}
                        >
                          {acc.badge}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Col>

            {/* Accreditation Details */}
            <Col lg={7}>
              <div className="accreditation-details">
                <h3 className="fw-light mb-4">FMHACA Accredited Manufacturer</h3>
                <p className="fs-5 text-muted mb-4">
                  Sun Optical Technologies Plc is officially accredited by The Food, 
                  Medicine and Health Care Administration and Control Authority of Ethiopia. 
                  Our accreditation ensures compliance with national standards for 
                  pharmaceutical and medical device manufacturing.
                </p>
                
                <div className="compliance-section mb-4">
                  <h5 className="mb-3">
                    <FaCheckCircle className="me-2 text-success" />
                    Compliance Points
                  </h5>
                  <Row className="g-2">
                    {compliancePoints.map((point, index) => (
                      <Col xs={12} sm={6} key={index}>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <FaStar className="text-warning" size={12} />
                          <span className="small">{point}</span>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </div>
                
                <div className="certificate-preview mt-4">
                  <div className="certificate-card p-3 rounded-3 border d-inline-block">
                    <div className="d-flex align-items-center gap-3">
                      <FaRegFileAlt className="text-primary" size={24} />
                      <div>
                        <h6 className="mb-1 fw-semibold">Certificate No: SOT/FMHACA/2023/001</h6>
                        <p className="text-muted small mb-0">Valid until: December 2025</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Why Choose Us Section */}
        <div className="features-section mb-5">
          <h3 className="text-center mb-4 fw-light">Why Choose Accredited Excellence?</h3>
          
          <Row className="g-4">
            {certifications.map((feature, index) => (
              <Col lg={3} md={6} key={index}>
                <div 
                  className="feature-card h-100 p-4 rounded-4"
                  onMouseEnter={() => setActiveFeature(index)}
                  style={{
                    background: activeFeature === index 
                      ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)'
                      : '#fff',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    boxShadow: activeFeature === index 
                      ? '0 15px 30px rgba(102, 126, 234, 0.15)' 
                      : '0 5px 20px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    transform: activeFeature === index ? 'translateY(-5px)' : 'translateY(0)'
                  }}
                >
                  <div className="feature-icon mb-3">
                    <div className="icon-wrapper rounded-circle d-inline-flex align-items-center justify-content-center"
                         style={{ 
                           width: '60px', 
                           height: '60px', 
                           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                           color: 'white',
                           transition: 'all 0.3s ease',
                           transform: activeFeature === index ? 'scale(1.1)' : 'scale(1)'
                         }}>
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h5 className="fw-semibold mb-3">{feature.title}</h5>
                  <p className="text-muted small mb-3">{feature.description}</p>
                  
                  <div className="feature-details">
                    {feature.details.map((detail, idx) => (
                      <Badge 
                        key={idx}
                        bg="light" 
                        text="primary"
                        className="me-2 mb-2"
                        style={{ borderRadius: '15px', padding: '5px 12px' }}
                      >
                        {detail}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* Trust Indicators */}
        <div className="trust-indicators bg-white rounded-4 shadow p-4 p-lg-5">
          <Row className="align-items-center">
            <Col lg={8}>
              <h4 className="fw-light mb-3">
                <FaHandshake className="me-3 text-primary" />
                Trusted by Ethiopia's Healthcare Sector
              </h4>
              <p className="text-muted mb-0">
                Our accreditations and certifications demonstrate our commitment to quality, 
                safety, and reliability. We're proud to be the trusted optical solutions 
                provider for hospitals, clinics, and healthcare professionals nationwide.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end">
              <div className="trust-stats">
                <div className="d-flex justify-content-center justify-content-lg-end gap-4">
                  <div className="text-center">
                    <h3 
                      className="fw-bold mb-1"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      100+
                    </h3>
                    <p className="text-muted small mb-0">Hospitals</p>
                  </div>
                  <div className="text-center">
                    <h3 
                      className="fw-bold mb-1"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      500+
                    </h3>
                    <p className="text-muted small mb-0">Clinics</p>
                  </div>
                  <div className="text-center">
                    <h3 
                      className="fw-bold mb-1"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      30+
                    </h3>
                    <p className="text-muted small mb-0">Years</p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Regulatory Compliance */}
        <div className="regulatory-section mt-5">
          <Row className="g-4">
            <Col md={6}>
              <div className="regulatory-card p-4 rounded-4 bg-primary text-white h-100">
                <h4 className="mb-3">
                  <FaBalanceScale className="me-3" />
                  Regulatory Compliance
                </h4>
                <p className="opacity-90">
                  We maintain strict adherence to all Ethiopian regulatory requirements 
                  for medical device manufacturing, ensuring every product meets the 
                  highest standards of quality and safety.
                </p>
                <ul className="list-unstyled mt-3">
                  <li className="mb-2">
                    <FaCheckCircle className="me-2" />
                    Regular regulatory inspections
                  </li>
                  <li className="mb-2">
                    <FaCheckCircle className="me-2" />
                    Updated documentation and records
                  </li>
                  <li>
                    <FaCheckCircle className="me-2" />
                    Continuous staff training
                  </li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="quality-card p-4 rounded-4 bg-white shadow h-100">
                <h4 className="mb-3 text-primary">
                  <FaAward className="me-3" />
                  Quality Commitment
                </h4>
                <p className="text-muted">
                  Our quality management system ensures consistent excellence across all 
                  operations, from raw material sourcing to final product delivery.
                </p>
                <div className="quality-badges mt-3">
                  <div className="d-flex flex-wrap gap-2">
                    <Badge bg="light" text="primary" className="px-3 py-2">
                      <FaStar className="me-1" />
                      Premium Quality
                    </Badge>
                    <Badge bg="light" text="primary" className="px-3 py-2">
                      <FaChartLine className="me-1" />
                      Continuous Improvement
                    </Badge>
                    <Badge bg="light" text="primary" className="px-3 py-2">
                      <FaUsers className="me-1" />
                      Customer Focused
                    </Badge>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>

      <style>{`
        .accreditation-section {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
        }

        .accreditation-showcase {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .accreditation-badge {
          transition: all 0.3s ease;
        }

        .accreditation-badge:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .certificate-card {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          border: 1px solid rgba(102, 126, 234, 0.2) !important;
        }

        .feature-card {
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          border-color: rgba(102, 126, 234, 0.3);
        }

        .trust-indicators {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .regulatory-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
        }

        .quality-card {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .rounded-4 {
          border-radius: 1rem !important;
        }

        @media (max-width: 768px) {
          .display-4 {
            font-size: 2.5rem;
          }
          
          .accreditation-badge {
            min-width: 120px;
          }
          
          .trust-stats {
            margin-top: 1.5rem;
          }
        }

        @media (max-width: 576px) {
          .display-4 {
            font-size: 2rem;
          }
          
          .lead {
            font-size: 1rem;
          }
          
          .accreditation-badges .d-flex {
            flex-direction: column;
            align-items: center;
          }
          
          .accreditation-badge {
            width: 100%;
            max-width: 200px;
          }
        }
      `}</style>
    </section>
  );
};

export default AccreditationSection;