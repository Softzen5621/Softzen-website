import "../styles/ecosystem.css";
import { Link } from "react-router-dom";

function ProductEcosystem() {

const products = [


{
  name: "SOFTZEN ONE™",
  href: "/one/featured",
  title: "Digital Business Operating System",
  price: "Starting at $999/month",
  badge: "FLAGSHIP PLATFORM",
  desc: "Unified command center connecting ERP, AI, CRM, HRMS and analytics into one enterprise workspace.",
  tags: ["Control Center", "SSO", "Analytics", "Governance"],
  featured: true
},

{
  name: "SOFTZEN ATLAS™",
  href: "/atlas/featured",
  title: "Enterprise Resource Platform",
  price: "Starting at $2,499/month",
  badge: "ENTERPRISE READY",
  desc: "Finance, procurement, inventory and operational intelligence for modern enterprises.",
  tags: ["Finance", "Operations", "Inventory", "Procurement"]
},

{
  name: "SOFTZEN QUANTUM™",
  href: "/quantum/featured",
  title: "Enterprise AI Platform",
  price: "Starting at $1,999/month",
  badge: "AI POWERED",
  desc: "AI copilots, intelligent automation and predictive decision systems.",
  tags: ["AI Agents", "Automation", "Predictions", "Insights"]
},

{
  name: "SOFTZEN ORBIT™",
  href: "/orbit/featured",
  title: "Education Operating System",
  price: "Starting at $499/month",
  badge: "EDTECH",
  desc: "Admissions, attendance, examinations and institutional management.",
  tags: ["Admissions", "Attendance", "Exams", "Fees"]
},

{
  name: "SOFTZEN PULSE™",
  href: "/pulse/featured",
  title: "Human Capital Suite",
  price: "Starting at $799/month",
  badge: "HRMS",
  desc: "Recruitment, payroll, performance and workforce intelligence.",
  tags: ["Payroll", "HR", "Recruitment", "Performance"]
},

{
  name: "SOFTZEN NEXUS™",
  title: "Learning Management Cloud",
  price: "Flexible plans for learning organizations",
  badge: "LEARNING CLOUD",
  desc: "A connected learning platform for schools, coaching institutes and education businesses — bringing courses, learners, content, assessments and operations together.",
  tags: ["LMS", "Live & Recorded Learning", "Assessments", "Learner Apps"],
  href: "/softzen-nexus"
},

{
  name: "SOFTZEN VERTEX™",
  href: "/vertex/featured",
  title: "Business Intelligence Platform",
  price: "Starting at $1,299/month",
  badge: "ANALYTICS",
  desc: "Executive dashboards, forecasting and real-time analytics.",
  tags: ["Analytics", "KPIs", "Forecasting", "Reports"]
},

{
  name: "SOFTZEN SENTINEL™",
  href: "/sentinel/featured",
  title: "Cyber Security Platform",
  price: "Contact Sales",
  badge: "SECURITY",
  desc: "Threat intelligence, compliance and enterprise security operations.",
  tags: ["Security", "Compliance", "Audit", "IAM"]
},

{
  name: "SOFTZEN FORGE™",
  href: "/forge/featured",
  title: "Application Development Platform",
  price: "Contact Sales",
  badge: "LOW CODE",
  desc: "Build enterprise applications, workflows and automations faster.",
  tags: ["Apps", "Workflow", "API", "Automation"]
},

{
  name: "SOFTZEN VECTOR™",
  href: "/vector/featured",
  title: "Supply Chain Platform",
  price: "Contact Sales",
  badge: "LOGISTICS",
  desc: "Warehouse, fleet and logistics management at enterprise scale.",
  tags: ["Logistics", "Fleet", "Warehouse", "Tracking"]
}


];

return ( <section id="products" className="ecosystem">


  <div className="section-header">

    <p>SOFTZEN ECOSYSTEM</p>

    <h2>
  10 Enterprise Products.
  <br />
  One Unified Ecosystem.
</h2>
    <span>
      A unified software ecosystem powering operations,
      intelligence, automation and growth for modern organizations.
    </span>

  </div>

  <div id="product" className="ecosystem-grid">

    {products.map((product, index) => (

      <div
        key={index}
        className={
          product.featured
            ? "eco-card featured"
            : "eco-card"
        }
      >

        <div className="product-top">

          <div className="product-badge">
            {product.name}
          </div>

          <div className="product-label">
            {product.badge}
          </div>

        </div>

        <h3>
          {product.title}
        </h3>

        <p>
          {product.desc}
        </p>

        <div className="product-price">
          {product.price}
        </div>

        <div className="tags">

          {product.tags.map((tag, i) => (
            <span key={i}>
              {tag}
            </span>
          ))}

        </div>
<Link to={product.href} className="product-btn">
  Explore Platform →
</Link>

      </div>

    ))}

  </div>

</section>

);
}

export default ProductEcosystem;
