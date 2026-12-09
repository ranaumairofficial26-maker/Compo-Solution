import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';
import { franchiseGroups, franchiseLines, franchiseLogoBase } from '../data/franchiseLines';
import '../styles/franchise.css';

export default function FranchisePage() {
  const [query, setQuery] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/);
  const groups = franchiseGroups.map(({ title, brands }) => ({
    title,
    brands: brands.filter(([name, , , products]) => {
      const searchableText = `${name} ${products}`.toLowerCase();
      return terms.every(term => searchableText.includes(term));
    }),
  })).filter(({ brands }) => brands.length);
  const count = groups.reduce((total, { brands }) => total + brands.length, 0);

  return (
    <main className="compo-franchise">
      <div className="compo-container">
        <header className="compo-franchise-header">
          <h1>Franchise Lines</h1>
          <p>Explore the component brands featured in the supplied Sourceability line card.</p>
        </header>

        <div className="compo-franchise-tools">
          <label className="compo-franchise-search">
            <Search size={20} aria-hidden="true" />
            <input type="search" aria-label="Search by franchise name or product type" placeholder="Search by franchise name or product type…" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <button type="button" className="compo-btn compo-btn-primary" onClick={() => window.print()}>
            <Download size={18} aria-hidden="true" /> Line Card (PDF)
          </button>
        </div>

        <p className="compo-franchise-count" role="status">{count} {count === 1 ? 'brand' : 'brands'}</p>
        {groups.map(({ title, brands }) => (
          <section key={title} className="compo-franchise-group">
            <h2>{title}</h2>
            <ul className="compo-franchise-grid">
            {brands.map(([name, slug, logo, products]) => (
              <li key={slug}>
                <article className="compo-franchise-card">
                  <span className="compo-franchise-logo"><img src={logo.startsWith('https://') ? logo : franchiseLogoBase + logo} alt="" loading="lazy" /></span>
                  <h3>{name}</h3>
                  <details className="compo-franchise-more">
                    <summary aria-label={`Learn more about ${name}`}>Learn more</summary>
                    <p>Product types: {products}</p>
                  </details>
                </article>
              </li>
            ))}
            </ul>
          </section>
        ))}
        {!count && <p>No matching brands. Try another name or product type.</p>}
        <section className="compo-franchise-print">
          <h1>Franchise Line Card</h1>
          <table>
            <thead><tr><th>Brand</th><th>Product types</th></tr></thead>
            <tbody>{franchiseLines.map(([name, slug, , products]) => (
              <tr key={slug}><td>{name}</td><td>{products}</td></tr>
            ))}</tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
