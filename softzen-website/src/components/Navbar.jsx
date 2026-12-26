import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ArrowUpRight, Blocks, X, BriefcaseBusiness, Globe2, Bot, GraduationCap, Users, BookOpen, ChartNoAxesCombined, ShieldCheck, Workflow, Truck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import "../styles/navbar.css";
import logo from "../assets/softzen-removebg-preview.png";
import { products } from "../data/products";

const productMarks = {
  "softzen-one": BriefcaseBusiness,
  "softzen-atlas": Globe2,
  "softzen-quantum": Bot,
  "softzen-orbit": GraduationCap,
  "softzen-pulse": Users,
  "softzen-nexus": BookOpen,
  "softzen-vertex": ChartNoAxesCombined,
  "softzen-sentinel": ShieldCheck,
  "softzen-forge": Workflow,
  "softzen-vector": Truck
};

function Navbar() {

const location = useLocation();
const isNexusRoute = location.pathname.includes("nexus");
const activeProduct = isNexusRoute ? undefined : products.find((item) =>
  location.pathname.includes(item.slug) ||
  location.pathname === `/${item.short.toLowerCase()}/featured`
);
const [menuOpen, setMenuOpen] = useState(false);
const [productsOpen, setProductsOpen] = useState(false);
const [showSalesModal, setShowSalesModal] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);
const [loading, setLoading] = useState(false);

useEffect(() => {
  setMenuOpen(false);
  setProductsOpen(false);
}, [location.pathname]);

const openDemoModal = () => {
  setFormData((current) => ({
    ...current,
    product: activeProduct?.name || (isNexusRoute ? "SOFTZEN NEXUS™" : current.product)
  }));
  setShowSalesModal(true);
};

const [formData, setFormData] = useState({
fullName: "",
company: "",
email: "",
phone: "",
companySize: "",
product: "",
message: ""
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});
};

const handleSubmit = async (e) => {

 
e.preventDefault();

setLoading(true);

try {

  await fetch(
    "https://script.google.com/macros/s/AKfycbzDj2GbfSLl0cNGmGkMwNqScjMo02MmggYr5mJyUt8PTJmFd6Q2acz-y7v2dXmGEcwM/exec",
    {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(formData)
    }
  );

  setShowSalesModal(false);
  setShowSuccess(true);

  setFormData({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    companySize: "",
    product: "",
    message: ""
  });

} catch (error) {

  alert(
    "Unable to submit request. Please try again."
  );

}

setLoading(false);
 

};

return (
<> <nav className={`navbar ${isNexusRoute ? "navbar-nexus" : ""} ${activeProduct ? `navbar-product navbar-product-${activeProduct.short.toLowerCase()}` : ""}`}>

 
    <div className="logo-section">

      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          textDecoration: "none"
        }}
      >
        <img src={logo} alt="Softzen" />

        <div>
          <h2>{isNexusRoute ? "Softzen Nexus" : activeProduct ? `Softzen ${activeProduct.short}` : "Softzen"}</h2>
          <span>{isNexusRoute ? "LEARNING CLOUD • BY SOFTZEN" : activeProduct ? activeProduct.title.toUpperCase() : "AI • ERP • Cloud • Analytics"}</span>
        </div>

      </Link>

    </div>

    <ul
      className={
        menuOpen
          ? "nav-links active"
          : "nav-links"
      }
    >

      <li>
        <a
          href={isNexusRoute ? "#nx-platform" : "/#products"}
          onClick={() => setMenuOpen(false)}
        >
          {isNexusRoute ? "Platform" : "Product Ecosystem"}
        </a>
      </li>

      <li className="product-menu-item">
        <button
          className={`product-launcher ${productsOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={productsOpen}
          onClick={() => setProductsOpen(!productsOpen)}
        >
          <span className="product-launcher-mark"><Blocks size={16}/></span>
          <span>Products</span><ChevronDown className="product-launcher-chevron" size={15}/>
        </button>
      </li>

      <li>
        <a
          href={isNexusRoute ? "#nx-audience" : "/#industries"}
          onClick={() => setMenuOpen(false)}
        >
          {isNexusRoute ? "Who It’s For" : "Industries"}
        </a>
      </li>

      <li>
        <a
          href="/#company"
          onClick={() => setMenuOpen(false)}
        >
          Company
        </a>
      </li>

      <li>
        <Link
          to="/life-at-softzen"
          onClick={() => setMenuOpen(false)}
        >
          Life @ Softzen
        </Link>
      </li>

      <li>
        <Link
          to="/careers"
          onClick={() => setMenuOpen(false)}
        >
          Careers
        </Link>
      </li>

      <li>
        <button
          className="nav-sales-btn"
          onClick={() => {
            openDemoModal();
            setMenuOpen(false);
          }}
        >
          Talk To Sales
        </button>
      </li>

    </ul>

    <button
      className="demo-btn"
      onClick={openDemoModal}
    >
      Request Demo
    </button>

    <button
      className="mobile-menu-btn"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      {menuOpen ? "✕" : "☰"}
    </button>

  </nav>

  {productsOpen && (
    <div className="product-picker-backdrop" onClick={() => setProductsOpen(false)}>
      <section className="product-picker" aria-label="Softzen product directory" onClick={(e) => e.stopPropagation()}>
        <div className="product-picker-intro">
          <span className="product-picker-overline"><Blocks size={14}/> THE SOFTZEN ECOSYSTEM</span>
          <h3>Technology for every<br/><em>next move.</em></h3>
          <p>Explore connected platforms built to help organisations teach, operate, automate and grow.</p>
          <a href="/#products" onClick={() => setProductsOpen(false)}>View the full ecosystem <ArrowUpRight size={15}/></a>
        </div>
        <div className="product-picker-content">
          <div className="product-picker-heading">
            <div><b>Explore products</b><small>Choose a platform to discover its capabilities.</small></div>
            <button type="button" aria-label="Close product menu" onClick={() => setProductsOpen(false)}><X size={17}/></button>
          </div>
          <div className="product-picker-grid">
            {products.map((product, index) => (
              <Link key={product.slug} to={product.slug === "softzen-nexus" ? "/softzen-nexus" : `/${product.short.toLowerCase()}/featured`} className="product-picker-card" onClick={() => { setProductsOpen(false); setMenuOpen(false); }}>
                <span className={`product-picker-symbol symbol-${index}`}><span className="product-picker-symbol-halo"/>{(() => { const Mark = productMarks[product.slug] || Sparkles; return <Mark size={19} strokeWidth={2.15}/>; })()}</span>
                <span className="product-picker-copy"><b>{product.name}</b><small>{product.title}</small></span>
                <ArrowUpRight className="product-picker-arrow" size={15}/>
              </Link>
            ))}
          </div>
          <div className="product-picker-footer"><span>Not sure where to start?</span><a href="mailto:sales@softzentechnology.com" onClick={() => setProductsOpen(false)}>Talk to our team <ArrowUpRight size={13}/></a></div>
        </div>
      </section>
    </div>
  )}

  {showSalesModal && (

    <div
      className={`sales-modal-overlay ${activeProduct ? `sales-modal-${activeProduct.short.toLowerCase()}` : isNexusRoute ? "sales-modal-nexus" : ""}`}
      onClick={() => setShowSalesModal(false)}
    >

      <form
        className="sales-modal"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >

        <button
          type="button"
          className="close-btn"
          onClick={() => setShowSalesModal(false)}
        >
          ✕
        </button>

        <h2>{activeProduct ? `Explore ${activeProduct.short}` : isNexusRoute ? "Explore Softzen Nexus" : "Talk To Sales"}</h2>

        <p className="sales-subtitle">
          {activeProduct
            ? `Request a personalised ${activeProduct.short} demonstration with our team.`
            : isNexusRoute
              ? "See how Softzen Nexus can power your learning business."
              : "Schedule a consultation with our enterprise solutions team."}
        </p>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Business Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <select
          name="companySize"
          value={formData.companySize}
          onChange={handleChange}
          required
        >
          <option value="">
            Company Size
          </option>

          <option value="1-10">
            1-10 Employees
          </option>

          <option value="11-50">
            11-50 Employees
          </option>

          <option value="51-200">
            51-200 Employees
          </option>

          <option value="201-1000">
            201-1000 Employees
          </option>

          <option value="1000+">
            1000+ Employees
          </option>

        </select>

        <select
          name="product"
          value={formData.product}
          onChange={handleChange}
          required
        >
          <option value="">
            Interested Product
          </option>

          {products.map((product) => (
            <option key={product.slug} value={product.name}>{product.name} — {product.title}</option>
          ))}

          <option value="Custom Development">Custom Development</option>

        </select>

        <textarea
          rows="4"
          name="message"
          placeholder="Tell us about your requirements..."
          value={formData.message}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {
            loading
              ? "Submitting..."
              : "Request Enterprise Demo"
          }
        </button>

      </form>

    </div>
  )}

  {showSuccess && (

    <div className="success-overlay">

      <div className="success-modal">

        <div className="success-icon">
          ✓
        </div>

        <h3>
          Request Submitted Successfully
        </h3>

        <p>
          Thank you for contacting Softzen.
          Our enterprise solutions team
          will contact you shortly.
        </p>

        <button
          onClick={() => setShowSuccess(false)}
        >
          Continue
        </button>

      </div>

    </div>
  )}

</>
 

);
}

export default Navbar;
