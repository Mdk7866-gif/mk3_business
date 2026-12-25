import { PhoneIcon } from "@/components/ContactActions";
import ProductCard from "@/components/ProductCard";
import { business, contact } from "@/data/business";
import { products } from "@/data/products";

function CeilingMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 8 9-4 9 4-9 4-9-4Zm0 4 9 4 9-4M3 16l9 4 9-4" />
    </svg>
  );
}

export default function QuotationPage() {
  return (
    <>
      <header className="site-header">
        <div className="shell site-header-inner">
          <div className="business-lockup">
            <span className="brand-mark"><CeilingMark /></span>
            <div>
              <p className="business-name">{business.name}</p>
              <p className="business-tagline">{business.tagline}</p>
            </div>
          </div>
          <a className="header-phone" href={contact.call}><PhoneIcon /> <span>{business.phone}</span></a>
        </div>
      </header>

      <main className="shell quotation-main">
        <div className="quotation-heading">
          <p className="eyebrow"><span aria-hidden="true" /> Digital quotation</p>
          <h1>Service catalogue</h1>
          <p className="quotation-summary">POP, gypsum and false-ceiling services for your space.</p>
        </div>

        <section className="catalogue" aria-labelledby="catalogue-title">
          <div className="catalogue-heading">
            <h2 id="catalogue-title">Services &amp; rates</h2>
            <span className="currency-label">{products.length} items · Rates in INR</span>
          </div>
          {products.some(({ unit }) => unit === null) && <p className="catalogue-note">Please confirm measurement units before booking.</p>}
          {products.some(({ image }) => image !== null) && <p className="catalogue-note">Photos are illustrative service references, not completed projects. Tap a photo to enlarge.</p>}
          <ul className="product-grid" role="list">
            {products.map((product, index) => <li key={product.id}><ProductCard product={product} eager={index === 0} /></li>)}
          </ul>
        </section>

        <section className="terms" aria-labelledby="terms-title">
          <h2 id="terms-title">Quotation terms</h2>
          <ol role="list">
            {business.terms.map((term, index) => (
              <li key={term}><span aria-hidden="true">0{index + 1}</span><p>{term}</p></li>
            ))}
          </ol>
        </section>

        <section className="business-details" aria-labelledby="business-details-title">
          <h2 id="business-details-title">Business details</h2>
          <address>
            <p>{business.address}</p>
            <a href={contact.email}>{business.email}</a>
          </address>
          <p className="business-tax"><strong>GSTIN</strong> {business.gstin}</p>
        </section>
      </main>

      <a className="quotation-download" href="/documents/quotation.pdf" download="quotation.pdf">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" />
        </svg>
        <span>Download PDF</span>
      </a>
    </>
  );
}
