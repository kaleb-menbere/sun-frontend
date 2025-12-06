import { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Badge } from 'react-bootstrap';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaPaperPlane,
  FaWhatsapp,
  FaBuilding,
  FaUser,
  FaComment,
  FaCheckCircle,
  FaHeadset,
  FaMapMarkedAlt
} from 'react-icons/fa';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedContact, setSelectedContact] = useState('general');

  const contactTypes = [
    { id: 'general', label: 'General Inquiry', icon: <FaComment /> },
    { id: 'sales', label: 'Sales', icon: <FaBuilding /> },
    { id: 'support', label: 'Technical Support', icon: <FaHeadset /> },
    { id: 'partnership', label: 'Partnership', icon: <FaUser /> }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', { ...formData, contactType: selectedContact });
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset form
      setFormData({ 
        name: '', 
        email: '', 
        phone: '', 
        company: '', 
        subject: '', 
        message: '' 
      });
      
      // Reset alert after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Our Location",
      details: [
        "Gambia Street, Kirkos, Leghar",
        "Addis Ababa, Ethiopia"
      ],
      link: "https://maps.google.com/?q=Gambia+Street,Kirkos,Addis+Ababa,Ethiopia",
      color: "#667eea"
    },
    {
      icon: <FaPhone />,
      title: "Call Us",
      details: [
        "+251 911 220 004",
        "+251 115 535 456"
      ],
      link: "tel:+251911220004",
      color: "#764ba2"
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      details: [
        "info@sunopticaltechnologies.com",
        "sales@sunopticaltechnologies.com"
      ],
      link: "mailto:info@sunopticaltechnologies.com",
      color: "#f59e0b"
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      details: [
        "+251 911 220 004",
        "Available 24/7 for quick queries"
      ],
      link: "https://wa.me/251911220004",
      color: "#25D366"
    }
  ];

  return (
    <section id="contact" className="contact-section py-5">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-6">
          <Badge 
            bg="primary" 
            className="mb-3 px-4 py-2 fs-6 rounded-pill"
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
          >
            Get in Touch
          </Badge>
          <h2 className="display-4 fw-light mb-3">
            Contact <span style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Us</span>
          </h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            Reach out to Ethiopia's leading optical solutions provider. Our team is ready to 
            assist you with quality eye care products and professional services.
          </p>
        </div>

        <Row className="g-5">
          {/* Contact Information */}
          <Col lg={4}>
            <div className="contact-info-section">
              {/* Contact Cards */}
              <Row className="g-3 mb-4">
                {contactInfo.map((info, index) => (
                  <Col md={6} lg={12} key={index}>
                    <a 
                      href={info.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-decoration-none"
                    >
                      <div className="contact-card p-4 rounded-4 shadow-sm bg-white h-100"
                           style={{ transition: 'all 0.3s ease' }}>
                        <div className="d-flex align-items-center gap-3">
                          <div className="contact-icon rounded-circle d-flex align-items-center justify-content-center"
                               style={{ 
                                 width: '50px', 
                                 height: '50px', 
                                 background: info.color,
                                 color: 'white'
                               }}>
                            {info.icon}
                          </div>
                          <div>
                            <h6 className="fw-semibold mb-1" style={{ color: '#1a1a1a' }}>
                              {info.title}
                            </h6>
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-muted small mb-0">{detail}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </a>
                  </Col>
                ))}
              </Row>

              {/* Business Hours */}
              <div className="business-hours p-4 rounded-4 shadow-sm bg-white mb-4">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="contact-icon rounded-circle d-flex align-items-center justify-content-center"
                       style={{ 
                         width: '50px', 
                         height: '50px', 
                         background: '#1a1a1a',
                         color: 'white'
                       }}>
                    <FaClock />
                  </div>
                  <div>
                    <h6 className="fw-semibold mb-1">Business Hours</h6>
                    <p className="text-muted small mb-0">We're here to help</p>
                  </div>
                </div>
                <div className="hours-list">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Monday - Friday:</span>
                    <span className="fw-semibold">8:30 AM - 5:30 PM</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Saturday:</span>
                    <span className="fw-semibold">9:00 AM - 1:00 PM</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Sunday:</span>
                    <span className="fw-semibold">Closed</span>
                  </div>
                </div>
              </div>

              {/* Map Preview */}
              <div className="map-preview rounded-4 overflow-hidden shadow-sm bg-white">
                <div className="p-3 border-bottom">
                  <h6 className="fw-semibold mb-0">
                    <FaMapMarkedAlt className="me-2" />
                    Find Us
                  </h6>
                </div>
                <div className="map-placeholder p-4 text-center"
                     style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
                  <div className="mb-3">
                    <div className="rounded-circle bg-primary d-inline-flex align-items-center justify-content-center"
                         style={{ width: '60px', height: '60px', color: 'white' }}>
                      <FaMapMarkerAlt size={24} />
                    </div>
                  </div>
                  <p className="text-muted mb-2">Gambia Street, Kirkos</p>
                  <a 
                    href="https://maps.google.com/?q=Gambia+Street,Kirkos,Addis+Ababa,Ethiopia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-decoration-none"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </Col>

          {/* Contact Form */}
          <Col lg={8}>
            <div className="contact-form-section">
              <div className="contact-form-card p-4 p-lg-5 rounded-4 shadow bg-white">
                {/* Contact Type Selector */}
                <div className="mb-4">
                  <h5 className="mb-3">What can we help you with?</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {contactTypes.map((type) => (
                      <button
                        key={type.id}
                        className={`contact-type-btn btn ${selectedContact === type.id ? 'active' : ''}`}
                        onClick={() => setSelectedContact(type.id)}
                        style={{
                          border: '2px solid',
                          borderColor: selectedContact === type.id ? '#667eea' : '#e5e7eb',
                          background: selectedContact === type.id ? 'rgba(102, 126, 234, 0.1)' : 'white',
                          color: selectedContact === type.id ? '#667eea' : '#374151',
                          borderRadius: '12px',
                          padding: '10px 20px',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <span className="me-2">{type.icon}</span>
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Success Alert */}
                {submitted && (
                  <Alert 
                    variant="success" 
                    onClose={() => setSubmitted(false)} 
                    dismissible
                    className="border-0 rounded-3"
                    style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)' }}
                  >
                    <div className="d-flex align-items-center">
                      <FaCheckCircle className="me-2 text-success" />
                      <div>
                        <h6 className="mb-0">Message Sent Successfully!</h6>
                        <p className="mb-0 small">
                          Thank you for contacting Sun Optical Technologies. We'll get back to you within 24 hours.
                        </p>
                      </div>
                    </div>
                  </Alert>
                )}

                {/* Contact Form */}
                <Form onSubmit={handleSubmit} className="mt-4">
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">Full Name *</Form.Label>
                        <div className="input-with-icon">
                          <FaUser className="input-icon" />
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter your full name"
                            className="ps-5 py-3"
                          />
                        </div>
                      </Form.Group>
                    </Col>
                    
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">Email Address *</Form.Label>
                        <div className="input-with-icon">
                          <FaEnvelope className="input-icon" />
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="Enter your email address"
                            className="ps-5 py-3"
                          />
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="g-3 mt-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">Phone Number</Form.Label>
                        <div className="input-with-icon">
                          <FaPhone className="input-icon" />
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+251 ___ ___ ___"
                            className="ps-5 py-3"
                          />
                        </div>
                      </Form.Group>
                    </Col>
                    
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">Company/Organization</Form.Label>
                        <div className="input-with-icon">
                          <FaBuilding className="input-icon" />
                          <Form.Control
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your company name"
                            className="ps-5 py-3"
                          />
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mt-3">
                    <Form.Label className="fw-semibold">Subject *</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What is this regarding?"
                      className="py-3"
                    />
                  </Form.Group>

                  <Form.Group className="mt-3">
                    <Form.Label className="fw-semibold">Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Please describe your inquiry in detail..."
                      className="py-3"
                      style={{ resize: 'none' }}
                    />
                  </Form.Group>

                  <div className="mt-4">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      disabled={isSubmitting}
                      className="px-5 py-3 rounded-pill fw-semibold"
                      style={{ 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        width: '100%',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="me-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                    
                    <p className="text-muted small text-center mt-3">
                      By submitting this form, you agree to our privacy policy. We'll never share your information.
                    </p>
                  </div>
                </Form>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <style>{`
        .contact-section {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
        }

        .contact-card {
          transition: all 0.3s ease;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .contact-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1) !important;
          border-color: #667eea;
        }

        .business-hours {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .map-preview {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .contact-form-card {
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .contact-type-btn {
          transition: all 0.3s ease !important;
        }

        .contact-type-btn:hover {
          border-color: #667eea !important;
          background: rgba(102, 126, 234, 0.05) !important;
        }

        .contact-type-btn.active {
          border-color: #667eea !important;
          background: rgba(102, 126, 234, 0.1) !important;
          color: #667eea !important;
        }

        .input-with-icon {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          z-index: 10;
        }

        .form-control {
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          transition: all 0.3s ease;
          font-size: 16px;
        }

        .form-control:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .btn-primary {
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3) !important;
        }

        .mb-6 {
          margin-bottom: 4rem !important;
        }

        .rounded-4 {
          border-radius: 1rem !important;
        }

        @media (max-width: 768px) {
          .display-4 {
            font-size: 2.5rem;
          }
          
          .contact-type-btn {
            width: 100%;
            margin-bottom: 8px;
          }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;