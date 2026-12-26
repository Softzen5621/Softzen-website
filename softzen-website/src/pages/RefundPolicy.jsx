import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/legal.css";

function RefundPolicy() {
  return <>
    <Navbar />
    <div className="legal-page legal-revamp">
      <div className="legal-container">
        <section className="legal-hero">
          <span className="legal-tag">SOFTZEN TECHNOLOGY · BILLING</span>
          <h1 className="legal-title">Refund & Cancellation Policy</h1>
          <p className="legal-desc">Please review subscription, cancellation and refund conditions before purchasing or activating a Softzen service.</p>
          <div className="legal-info">
            <div><small>Effective date</small><strong>26 December 2026</strong></div>
            <div><small>Applies to</small><strong>Paid software services</strong></div>
            <div><small>Billing support</small><strong>support@softzentechnology.com</strong></div>
          </div>
        </section>
        <div className="legal-main legal-main-single">
          <section className="legal-card refund-highlight"><h2>General no-refund position</h2><p>Except where a refund is required by applicable law or expressly agreed in a signed written agreement, payments for activated subscriptions, digital access, consumed credits or usage, completed work, configuration, onboarding and elapsed subscription periods are non-refundable and non-transferable.</p></section>
          <section className="legal-card"><h2>Before you purchase</h2><p>Please review the product description, included features, usage limits, subscription term, implementation scope and applicable order form before making payment. If you need clarification, contact our team before purchase.</p></section>
          <section className="legal-card"><h2>Subscription cancellation</h2><p>You may request cancellation or non-renewal by contacting the billing or support team using the contact details below, or through the account controls where available. Unless your order form says otherwise, cancellation prevents the next renewal and does not automatically refund amounts already paid or cancel amounts already due for the current term.</p></section>
          <section className="legal-card"><h2>Exceptions and payment corrections</h2><p>Where required by applicable law, or where Softzen confirms a duplicate charge, an erroneous payment received by Softzen, or a payment for a service that was not provided as agreed, the matter will be reviewed and handled in accordance with applicable law and the relevant transaction records. Any approved refund will ordinarily be returned through the original payment method where supported by the payment provider.</p></section>
          <section className="legal-card"><h2>Third-party charges</h2><p>Payment gateway fees, bank charges, taxes, app-store charges, hosting or third-party provider charges may be governed by the relevant provider’s terms. Softzen cannot promise a reversal of charges collected independently by another provider.</p></section>
          <section className="legal-card"><h2>How to contact us</h2><p>Send the registered account email, product or subscription name, transaction reference, payment date and a short explanation to support@softzentechnology.com. We provide support and review requests; contacting support does not itself guarantee a refund or a particular outcome.</p></section>
          <section className="legal-card"><h2>Mandatory rights</h2><p>Nothing in this Policy is intended to remove, restrict or waive any consumer right, statutory remedy or other protection that cannot lawfully be excluded under applicable law. If a mandatory legal requirement conflicts with this Policy, that requirement will prevail to the extent of the conflict.</p></section>
        </div>
      </div>
    </div>
    <Footer />
  </>;
}
export default RefundPolicy;
