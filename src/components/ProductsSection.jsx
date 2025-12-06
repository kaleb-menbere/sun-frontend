import { useState } from 'react';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { 
  FaGlasses, 
  FaSun, 
  FaShieldAlt, 
  FaStar, 
  FaChevronRight, 
  FaShoppingCart, 
  FaEye,
  FaTruck,
  FaClock,
  FaAward,
  FaHome
} from 'react-icons/fa';

const ProductsSection = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      icon: <FaGlasses size={40} />,
      title: "Prescription Lenses",
      description: "Advanced prescription lenses crafted with precision optics for crystal-clear vision",
      features: ["Single Vision", "Bifocal", "Progressive", "Photochromic"],
      price: "Starting at ETB 1,500",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Vision Care"
    },
    {
      id: 2,
      icon: <FaSun size={40} />,
      title: "Sunglass Lenses",
      description: "Premium polarized lenses with 100% UV protection and superior glare reduction",
      features: ["Polarized", "Mirrored", "Gradient", "Tinted"],
      price: "Starting at ETB 2,200",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Sun Protection"
    },
    {
      id: 3,
      icon: <FaShieldAlt size={40} />,
      title: "Protective Lenses",
      description: "Engineered for safety with advanced protective coatings and impact resistance",
      features: ["Anti-scratch", "Anti-reflective", "Blue light filter", "Impact resistant"],
      price: "Starting at ETB 1,800",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Safety"
    },
    {
      id: 4,
      icon: <FaStar size={40} />,
      title: "Frames Collection",
      description: "Curated collection of designer frames combining style with durability",
      features: ["Metal Frames", "Acetate Frames", "Rimless", "Children's Frames"],
      price: "Starting at ETB 3,500",
      image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Eyewear"
    }
  ];

  return (
    <section id="products" className="py-5" style={{ 
      background: 'linear-gradient(to bottom, #ffffff 0%, #f8fafc 100%)',
      minHeight: '100vh'
    }}>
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
            Premium Selection
          </Badge>
          <h2 className="display-4 fw-light mb-3">
            Our Optical Products
          </h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Supplying Ethiopia's widest range of precision lenses and premium eyewear
          </p>
        </div>

        {/* Product Grid - FIXED Row */}
        <Row className="row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 mb-5">
          {products.map((product) => (
            <Col key={product.id} className="mb-4">
              <div 
                className="product-card h-100 rounded-4 shadow position-relative overflow-hidden bg-white"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                style={{
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: hoveredProduct === product.id ? 'translateY(-10px)' : 'translateY(0)',
                  boxShadow: hoveredProduct === product.id 
                    ? '0 20px 40px rgba(0, 0, 0, 0.1)' 
                    : '0 5px 20px rgba(0, 0, 0, 0.05)'
                }}
              >
                {/* Product Image */}
                <div className="position-relative overflow-hidden" style={{ height: '200px' }}>
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-100 h-100 object-fit-cover"
                    style={{
                      transition: 'transform 0.5s ease',
                      transform: hoveredProduct === product.id ? 'scale(1.05)' : 'scale(1)'
                    }}
                  />
                  <Badge 
                    bg="dark" 
                    className="position-absolute top-0 start-0 m-3"
                  >
                    {product.category}
                  </Badge>
                  
                  {/* Quick View Overlay */}
                  <div 
                    className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.3)',
                      opacity: hoveredProduct === product.id ? 1 : 0,
                      transition: 'opacity 0.3s ease'
                    }}
                  >
                    <Button 
                      variant="light" 
                      className="rounded-pill"
                    >
                      <FaEye className="me-2" />
                      Quick View
                    </Button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  {/* Header */}
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <div className="text-primary">
                      {product.icon}
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-2">{product.title}</h5>
                      <p className="text-primary fw-semibold mb-0">{product.price}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <Badge 
                        key={idx}
                        bg="light" 
                        text="primary"
                        className="px-3 py-2"
                        style={{ borderRadius: '15px' }}
                      >
                        {feature}
                      </Badge>
                    ))}
                    {product.features.length > 2 && (
                      <Badge 
                        bg="light" 
                        text="muted"
                        className="px-3 py-2"
                        style={{ borderRadius: '15px' }}
                      >
                        +{product.features.length - 2} more
                      </Badge>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex gap-2">
                    <Button 
                      variant="outline-primary" 
                      className="flex-grow-1 rounded-pill"
                    >
                      View Details
                      <FaChevronRight className="ms-2" />
                    </Button>
                    <Button 
                      variant="primary" 
                      className="flex-grow-1 rounded-pill"
                      style={{ 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none'
                      }}
                    >
                      <FaShoppingCart className="me-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Stats Bar */}
        <div className="bg-white rounded-4 shadow p-4 mb-5">
          <Row className="row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            <Col>
              <div className="p-3 text-center">
                <h3 
                  className="fw-bold mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  500+
                </h3>
                <p className="text-muted text-uppercase mb-0" style={{ fontSize: '0.9rem', letterSpacing: '1px' }}>
                  Product Variants
                </p>
              </div>
            </Col>
            <Col>
              <div className="p-3 text-center">
                <h3 
                  className="fw-bold mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  30+
                </h3>
                <p className="text-muted text-uppercase mb-0" style={{ fontSize: '0.9rem', letterSpacing: '1px' }}>
                  Brands
                </p>
              </div>
            </Col>
            <Col>
              <div className="p-3 text-center">
                <h3 
                  className="fw-bold mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  24/7
                </h3>
                <p className="text-muted text-uppercase mb-0" style={{ fontSize: '0.9rem', letterSpacing: '1px' }}>
                  Support
                </p>
              </div>
            </Col>
            <Col>
              <div className="p-3 text-center">
                <h3 
                  className="fw-bold mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  Nationwide
                </h3>
                <p className="text-muted text-uppercase mb-0" style={{ fontSize: '0.9rem', letterSpacing: '1px' }}>
                  Delivery
                </p>
              </div>
            </Col>
          </Row>
        </div>

        {/* Benefits Section */}
        <Row className="row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 mt-5 mb-5">
          <Col>
            <div className="text-center p-3 h-100">
              <div 
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white'
                }}
              >
                <FaTruck size={24} />
              </div>
              <h6>Free Delivery</h6>
              <p className="text-muted small mb-0">Across Addis Ababa</p>
            </div>
          </Col>
          <Col>
            <div className="text-center p-3 h-100">
              <div 
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white'
                }}
              >
                <FaAward size={24} />
              </div>
              <h6>2-Year Warranty</h6>
              <p className="text-muted small mb-0">On all products</p>
            </div>
          </Col>
          <Col>
            <div className="text-center p-3 h-100">
              <div 
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white'
                }}
              >
                <FaClock size={24} />
              </div>
              <h6>Same Day Service</h6>
              <p className="text-muted small mb-0">For prescription lenses</p>
            </div>
          </Col>
          <Col>
            <div className="text-center p-3 h-100">
              <div 
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white'
                }}
              >
                <FaHome size={24} />
              </div>
              <h6>Free Eye Test</h6>
              <p className="text-muted small mb-0">With any purchase</p>
            </div>
          </Col>
        </Row>

        {/* CTA Section */}
        <div 
          className="text-center py-5 px-4 rounded-4 mt-5"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
          }}
        >
          <h3 className="mb-3 fw-light">Need Custom Optical Solutions?</h3>
          <p className="mb-4 opacity-75">
            Our experts can help you find the perfect vision solution
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Button 
              variant="light" 
              size="lg" 
              className="px-4 py-3 rounded-pill fw-semibold"
            >
              Book Consultation
            </Button>
            <Button 
              variant="outline-light" 
              size="lg" 
              className="px-4 py-3 rounded-pill"
            >
              View All Products
            </Button>
          </div>
        </div>
      </Container>

      <style>{`
        .product-card {
          transition: all 0.3s ease;
        }
        
        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1) !important;
        }
        
        .rounded-4 {
          border-radius: 1rem !important;
        }
        
        .object-fit-cover {
          object-fit: cover;
        }
        
        .flex-grow-1 {
          flex-grow: 1;
        }
        
        /* Fix for Bootstrap gutters */
        .g-4 {
          --bs-gutter-x: 1.5rem;
          --bs-gutter-y: 1.5rem;
        }
        
        /* Ensure columns have proper spacing */
        .col {
          padding-left: calc(var(--bs-gutter-x) * .5);
          padding-right: calc(var(--bs-gutter-x) * .5);
          margin-top: var(--bs-gutter-y);
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          .display-4 {
            font-size: 2.5rem;
          }
          
          .product-card {
            margin-bottom: 1rem;
          }
          
          .row-cols-md-2 > .col {
            flex: 0 0 auto;
            width: 50%;
          }
        }
        
        @media (max-width: 576px) {
          .row-cols-1 > .col {
            flex: 0 0 auto;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductsSection;