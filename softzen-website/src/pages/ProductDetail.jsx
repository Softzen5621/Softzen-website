import { Link, useParams } from "react-router-dom";
import { getProduct } from "../data/products";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/productDetail.css";

function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);

  if (!product) {
    return <><Navbar /><main className="pd-not-found"><h1>Product not found</h1><Link to="/">Explore Softzen products</Link></main><Footer variant={`product-${product.short.toLowerCase()}`} /></>;
  }

  return (
    <div className={`product-detail-page pd-theme-${product.short.toLowerCase()}`}>
      <Navbar />
      <main>
        <section className="pd-hero">
          <div className="pd-hero-glow" />
          <div className="pd-container pd-hero-grid">
            <div className="pd-hero-copy">
              <div className="pd-breadcrumb"><Link to="/">Softzen Technology</Link><span>/</span><Link to="/#products">Products</Link><span>/</span><b>{product.short}</b></div>
              <span className="pd-eyebrow"><i /> {product.badge}</span>
              <p className="pd-brand">{product.name}</p>
              <h1>{product.title}<br /><em>Built for what’s next.</em></h1>
              <p className="pd-lead">{product.desc}</p>
              <div className="pd-actions"><a className="pd-primary" href="mailto:sales@softzentechnology.com?subject=Product%20Enquiry">Talk to our team <span>↗</span></a><a className="pd-secondary" href="#capabilities">Explore capabilities ↓</a></div>
              <div className="pd-audience"><span>DESIGNED FOR</span><b>{product.audience}</b></div>
            </div>
            <div className="pd-visual">
              <div className="pd-visual-top"><span className="pd-orb">S</span><div><b>SOFTZEN TECHNOLOGY</b><small>PRODUCT ECOSYSTEM</small></div><span className="pd-live">● PRODUCT OVERVIEW</span></div>
              <div className="pd-visual-body"><div className="pd-visual-sidebar"><i>⌂</i><i>▦</i><i>◫</i><i>◎</i><i>⚙</i></div><div className="pd-visual-main"><small>YOUR CONNECTED WORKSPACE</small><h3>{product.short}<br/> <span>{product.title}</span></h3><p>{product.desc}</p><div className="pd-visual-tags">{product.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="pd-visual-foot"><span>Designed around your workflows</span><b>SOFTZEN™</b></div></div></div>
              <div className="pd-visual-caption">Illustrative product concept · Interface shown for presentation</div>
            </div>
          </div>
        </section>

        <section className="pd-overview pd-container">
          <div><span className="pd-section-kicker">A CONNECTED APPROACH</span><h2>Make complex work<br/><em>feel connected.</em></h2></div>
          <p>{product.overview} Explore the capability areas below to understand how the product is positioned within the Softzen ecosystem. Specific modules and integrations depend on the selected implementation and plan.</p>
        </section>

        <section className="pd-capabilities" id="capabilities">
          <div className="pd-container">
            <div className="pd-section-heading"><span className="pd-section-kicker">PRODUCT CAPABILITIES</span><h2>Everything important.<br/><em>Connected in one place.</em></h2><p>A structured view of the key capability areas this platform is designed to support.</p></div>
            <div className="pd-module-grid">{product.modules.map(([name,desc],i)=><article className="pd-module" key={name}><span className="pd-module-number">{String(i+1).padStart(2,"0")}</span><div className="pd-module-icon">{["◈","▤","⌘","◉","✳"][i%5]}</div><h3>{name}</h3><p>{desc}</p><span className="pd-module-line" /></article>)}</div>
          </div>
        </section>

        <section className="pd-usecases pd-container">
          <div className="pd-usecase-intro"><span className="pd-section-kicker">WHERE IT FITS</span><h2>Designed around<br/>real-world work.</h2><p>Adapt the platform around your organisation, workflows and operating model.</p></div>
          <div className="pd-usecase-list">{product.useCases.map((item,i)=><div key={item}><span>0{i+1}</span><b>{item}</b><i>↗</i></div>)}</div>
        </section>

        <section className="pd-ecosystem">
          <div className="pd-container pd-eco-inner"><div><span className="pd-section-kicker">PART OF SOMETHING BIGGER</span><h2>One technology partner.<br/><em>A connected ecosystem.</em></h2><p>Explore other Softzen platforms and discover how the wider ecosystem can support your organisation.</p></div><Link to="/#products" className="pd-secondary">Explore all products ↗</Link></div>
        </section>

        <section className="pd-cta pd-container"><div><span className="pd-section-kicker">LET’S BUILD WHAT’S NEXT</span><h2>See how {product.short} can<br/><em>work for your organisation.</em></h2><p>Tell us about your goals. Our team can help you explore the right product direction and implementation approach.</p><div className="pd-actions"><a className="pd-primary" href={`mailto:sales@softzentechnology.com?subject=${encodeURIComponent(product.name+" enquiry")}`}>Contact sales ↗</a><a className="pd-secondary" href="mailto:enquiry@softzentechnology.com">General enquiries</a></div></div><div className="pd-cta-mark">S<span>SOFTZEN</span><small>TECHNOLOGY</small></div></section>
      </main>
      <Footer variant={`product-${product.short.toLowerCase()}`} />
    </div>
  );
}
export default ProductDetail;
