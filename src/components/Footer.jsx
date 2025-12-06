import { Container, Row, Col, Form, Button } from "react-bootstrap";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaArrowRight,
  FaShieldAlt,
  FaHeart,
  FaRegCopyright,
  FaClock,
  FaCalendarAlt,
  FaCalendarCheck,
  FaCalendarTimes,
} from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribed:", email);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Partnership", href: "#partnership" },
    { name: "Accreditation", href: "#accreditation" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Prescription Lenses Manufacturing",
    "Sunglass Lenses Production",
    "Optical Frames Distribution",
    "Medical Device Supply",
    "B2B Optical Solutions",
    "Custom Optical Design",
  ];

  const socialLinks = [
    { icon: <FaFacebook />, href: "#", label: "Facebook" },
    { icon: <FaTwitter />, href: "#", label: "Twitter" },
    { icon: <FaLinkedin />, href: "#", label: "LinkedIn" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
    { icon: <FaYoutube />, href: "#", label: "YouTube" },
  ];

  const contactInfo = [
    { icon: <FaPhone />, text: "+251 911 220 004" },
    { icon: <FaEnvelope />, text: "info@sunopticaltechnologies.com" },
    {
      icon: <FaMapMarkerAlt />,
      text: "Gambia Street, Kirkos, Addis Ababa, Ethiopia",
    },
  ];

  const businessHours = [
    {
      day: "Monday - Friday",
      time: "8:30 AM - 5:30 PM",
      icon: <FaCalendarCheck />,
      color: "#10b981", // Green for open
    },
    {
      day: "Saturday",
      time: "9:00 AM - 1:00 PM",
      icon: <FaClock />,
      color: "#f59e0b", // Orange for limited hours
    },
    {
      day: "Sunday",
      time: "Closed",
      icon: <FaCalendarTimes />,
      color: "#ef4444", // Red for closed
    },
  ];

  return (
    <footer className="footer py-5 position-relative overflow-hidden">
      {/* Background Elements */}
      <div className="footer-background position-absolute top-0 start-0 w-100 h-100"></div>

      {/* Top Wave */}
      <div className="footer-wave position-absolute top-0 start-0 w-100">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-100 h-auto"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="rgba(255, 255, 255, 0.05)"
          ></path>
        </svg>
      </div>

      <Container className="position-relative z-2">
        {/* Newsletter Section */}
        <div className="newsletter-section bg-gradient-primary text-white rounded-4 p-4 p-lg-5 mb-5 shadow-lg">
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <h3 className="fw-light mb-2">Stay Updated</h3>
              <p className="opacity-90 mb-0">
                Subscribe to our newsletter for the latest optical innovations
                and industry insights.
              </p>
            </Col>
            <Col lg={6}>
              <Form onSubmit={handleSubscribe} className="d-flex gap-2">
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-pill border-0 py-3"
                  required
                />
                <Button
                  type="submit"
                  variant="light"
                  className="rounded-pill px-4 px-lg-5 fw-semibold d-flex align-items-center"
                >
                  {subscribed ? "Subscribed!" : "Subscribe"}
                  <FaPaperPlane className="ms-2" />
                </Button>
              </Form>
              {subscribed && (
                <p className="text-success mt-2 mb-0 small">
                  Thank you for subscribing to our newsletter!
                </p>
              )}
            </Col>
          </Row>
        </div>

        {/* Main Footer Content */}
        <Row className="g-5 mb-5">
          {/* Company Info */}
          <Col lg={4} className="mb-5 mb-lg-0">
            <div className="company-info">
              <div className="footer-logo mb-4">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="logo-circle bg-white rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "50px", height: "50px" }}
                  >
                    <span className="text-primary fw-bold">SOT</span>
                  </div>
                  <div>
                    <h4 className="text-white mb-0 fw-light">Sun Optical</h4>
                    <p className="text-light opacity-75 mb-0">
                      Technologies Plc
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-light opacity-75 mb-4">
                Pioneer and leading eye-wear manufacturer and distributor in
                Ethiopia, providing advanced optical solutions since 1993.
              </p>

              {/* Contact Info */}
              <div className="contact-info mb-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="d-flex align-items-center gap-3 mb-3"
                  >
                    <div
                      className="contact-icon bg-white bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "36px", height: "36px" }}
                    >
                      {info.icon}
                    </div>
                    <span className="text-light">{info.text}</span>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="social-links">
                <h6 className="text-white mb-3">Follow Us</h6>
                <div className="d-flex gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="social-icon d-flex align-items-center justify-content-center rounded-circle"
                      aria-label={social.label}
                      style={{
                        width: "40px",
                        height: "40px",
                        background: "rgba(255, 255, 255, 0.1)",
                        color: "white",
                        textDecoration: "none",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Col>

          {/* Quick Links & Services */}
          <Col lg={4} className="mb-5 mb-lg-0">
            <Row>
              <Col md={6} className="mb-4 mb-md-0">
                <h5 className="text-white mb-4">Quick Links</h5>
                <ul className="list-unstyled">
                  {quickLinks.map((link, index) => (
                    <li key={index} className="mb-3">
                      <a
                        href={link.href}
                        className="footer-link d-flex align-items-center gap-2 text-decoration-none"
                      >
                        <FaArrowRight size={12} />
                        <span className="text-light opacity-75">
                          {link.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Col>

              <Col md={6}>
                <h5 className="text-white mb-4">Our Services</h5>
                <ul className="list-unstyled">
                  {services.map((service, index) => (
                    <li key={index} className="mb-3">
                      <div className="d-flex align-items-start gap-2">
                        <div className="service-bullet mt-1">
                          <div
                            className="bullet-point"
                            style={{
                              width: "6px",
                              height: "6px",
                              background: "#667eea",
                              borderRadius: "50%",
                            }}
                          ></div>
                        </div>
                        <span className="text-light opacity-75">{service}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Col>
            </Row>
          </Col>

          {/* Business Hours - WITH DARKER BACKGROUND */}
          <Col lg={4}>
            <div 
              className="business-hours rounded-4 p-4 h-100"
              style={{
                background: "rgba(15, 23, 42, 0.9)", // Dark blue background
                border: "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-4">
                <div
                  className="hours-icon rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <FaCalendarAlt className="text-white" />
                </div>
                <h5 className="text-white mb-0">
                  Business Hours
                </h5>
              </div>

              <div className="hours-list">
                {businessHours.map((hour, index) => (
                  <div
                    key={index}
                    className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom border-white border-opacity-10"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div className="hour-icon" style={{ color: hour.color }}>
                        {hour.icon}
                      </div>
                      <div>
                        <span className="text-white fw-medium">
                          {hour.day}
                        </span>
                      </div>
                    </div>
                    <span className="fw-semibold" style={{ color: hour.color }}>
                      {hour.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Accreditation */}
              <div className="mt-4 pt-3 border-top border-white border-opacity-10">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="accreditation-icon bg-gradient-primary rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "36px", height: "36px", flexShrink: 0 }}
                  >
                    <FaShieldAlt className="text-white" />
                  </div>
                  <div>
                    <span className="text-white small fw-semibold d-block">
                      FMHACA Accredited
                    </span>
                    <span className="text-light opacity-75 small">
                      Official License No: SOT/FMHACA/2023/001
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Bottom Footer */}
        <div className="border-top border-white border-opacity-10 pt-4">
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <span className="text-light opacity-75 small">
                  <FaRegCopyright className="me-1" />
                  {new Date().getFullYear()} Sun Optical Technologies Plc. All
                  rights reserved.
                </span>
                <div className="d-flex gap-3">
                  <a
                    href="#"
                    className="text-light opacity-75 small text-decoration-none"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#"
                    className="text-light opacity-75 small text-decoration-none"
                  >
                    Terms of Service
                  </a>
                  <a
                    href="#"
                    className="text-light opacity-75 small text-decoration-none"
                  >
                    Cookie Policy
                  </a>
                </div>
              </div>
            </Col>

            <Col lg={6} className="text-lg-end">
              <p className="text-light opacity-75 small mb-0">
                Made with <FaHeart className="text-danger" /> in Ethiopia ·
                Pioneering Eye Care Since 1993
              </p>
            </Col>
          </Row>
        </div>
      </Container>

      <style>{`
        .footer {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          position: relative;
        }

        .footer-background {
          background: radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.1) 0%, transparent 50%);
        }

        .footer-wave {
          transform: translateY(-99%);
        }

        .bg-gradient-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
        }

        .footer-logo .logo-circle {
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .social-icon:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        .footer-link {
          transition: all 0.3s ease;
        }

        .footer-link:hover {
          transform: translateX(5px);
        }

        .footer-link:hover span {
          color: white !important;
          opacity: 1 !important;
        }

        .service-bullet {
          transition: all 0.3s ease;
        }

        .footer li:hover .service-bullet {
          transform: scale(1.2);
        }

        /* Remove old business-hours background styles */
        .newsletter-section {
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .contact-icon {
          transition: all 0.3s ease;
        }

        .contact-icon:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
          transform: rotate(10deg);
        }

        /* Business Hours Specific Styles */
        .hours-icon {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .hour-icon {
          font-size: 18px;
          width: 24px;
          text-align: center;
        }

        /* Color coding for business hours */
        .business-hours .fw-semibold {
          font-size: 0.95rem;
        }

        .rounded-4 {
          border-radius: 1rem !important;
        }

        @media (max-width: 768px) {
          .footer {
            padding-top: 3rem;
            padding-bottom: 3rem;
          }
          
          .newsletter-section .d-flex {
            flex-direction: column;
          }
          
          .newsletter-section .btn {
            width: 100%;
            margin-top: 1rem;
          }
          
          .business-hours {
            margin-top: 2rem;
          }
        }

        @media (max-width: 576px) {
          .footer h3 {
            font-size: 1.5rem;
          }
          
          .footer h4 {
            font-size: 1.25rem;
          }
          
          .footer h5 {
            font-size: 1.1rem;
          }
          
          .business-hours .d-flex {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .business-hours .fw-semibold {
            align-self: flex-end;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;