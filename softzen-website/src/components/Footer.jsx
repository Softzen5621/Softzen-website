import { Link } from "react-router-dom";
import "../styles/footer.css";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { products } from "../data/products";
function Footer({ variant = "default" }) {
  return (
    <footer className={`footer ${variant ? "footer-" + variant : ""}`}>
      {variant === "nexus" && <div className="footer-nexus-ribbon"><span>SOFTZEN NEXUS</span><b>Teach. Create. Grow.</b><small>Your learning business, beautifully connected.</small></div>}

      <div className="footer-glow"></div>

      <div className="footer-top">

        {/* BRAND */}

        <div className="footer-brand">

          <h2>
            {variant === "nexus" ? "SOFTZEN NEXUS" : "SOFTZEN"}
          </h2>

          <p>
            {variant === "nexus"
              ? "A connected learning platform for educators, creators, coaches and institutions. Build your brand, deliver learning and grow your education business with Softzen Nexus."
              : "Building Enterprise Software For The Future. Softzen delivers ERP, AI, CRM, HRMS, Analytics, Cyber Security and Industry Solutions for organizations worldwide."}
          </p>
          <a href="mailto:enquiry@softzentechnology.com">
          <div className="footer-email">
            ✉ enquiry@softzentechnology.com
          </div></a>
          <div className="footer-social">

  <div className="footer-social-icons">

    <a
      href="https://www.linkedin.com/company/softzen-technology"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
    >
      <FaLinkedinIn />
    </a>

    <a
      href="https://www.instagram.com/softzentechnology"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
    >
      <FaInstagram />
    </a>

  </div>

</div>

        </div>
        

        {/* PRODUCTS */}

        <div className="footer-column">

          <h3>Products</h3>

          {products.map((product) => (
            <Link key={product.slug} to={product.slug === "softzen-nexus" ? "/softzen-nexus" : `/${product.short.toLowerCase()}/featured`}>
              {product.name}
            </Link>
          ))}

        </div>

        {/* SOLUTIONS */}

        <div className="footer-column">

          <h3>Solutions</h3>

          <a href="#contact">Education</a>
          <a href="#contact">Healthcare</a>
          <a href="#contact">Banking & Finance</a>
          <a href="#contact">Manufacturing</a>
          <a href="#contact">Logistics</a>
          <a href="#contact">Retail & Ecommerce</a>
          <a href="#contact">Government</a>
          <a href="#contact">Telecommunications</a>

        </div>

        {/* CONTACT */}

        <div className="footer-column">

          <h3>Contact</h3>

          <a href="mailto:enquiry@softzentechnology.com">General Enquiries</a>
          <a href="mailto:sales@softzentechnology.com">Sales &amp; Product Demos</a>
          <a href="mailto:support@softzentechnology.com">Customer Support</a>
          <a href="mailto:careers@softzentechnology.com">Careers</a>
          <a href="mailto:compliance@softzentechnology.com">Compliance</a>
          <a href="mailto:labs@softzentechnology.com">Labs &amp; Innovation</a>
          <a href="mailto:legal@softzentechnology.com">Legal Escalations</a>

         <a
  href="#contact"
  onClick={(e) => {
    e.preventDefault();
    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }}
>
  Request Demo
</a>

          <a href="#contact">
            Product Consultation
          </a>

          <a href="#contact">
            Enterprise Pricing
          </a>
<a href="#contact">
          <button 
            className="footer-btn"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({
                  behavior:"smooth"
                })
            }
          >
            Contact Sales
          </button>
</a>
        </div>

      </div>

      <div className="footer-bottom">

  <p>
    © 2026 Softzen Technology.
    All Rights Reserved.
  </p>

  <div className="footer-bottom-links">

    <Link to="/privacy-policy">
      Privacy Policy
    </Link>

    <Link to="/terms-of-service">
      Terms Of Service
    </Link>

    <Link to="/security">
      Security
    </Link>

  </div>

</div>
    </footer>
  );
}

export default Footer;