import React, { useState } from 'react';
import { technologyLineCard } from '../data/technologyLineCard';
import '../styles/certifications.css';

const categories = Object.keys(technologyLineCard);

export default function CertificationsPage() {
  const [category, setCategory] = useState(categories[0]);

  return (
    <main className="compo-certifications">
      <div className="compo-container">
        <header className="compo-certifications-header">
          <h1>Certifications &amp; Memberships</h1>
          <h2>Technology Line Card</h2>
          <p>Sourceability Franchise &amp; Rep · October 2026</p>
        </header>
        <div className="compo-certifications-categories" role="group" aria-label="Technology categories">
          {categories.map(name => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="compo-certifications-table">
          <table aria-label={`${category} line card`}>
            <thead><tr><th scope="col">Manufacturer</th><th scope="col">Products</th><th scope="col">Competitors</th></tr></thead>
            <tbody>
              {technologyLineCard[category].map(([manufacturer, products, competitors]) => (
                <tr key={manufacturer}>
                  <th scope="row"><span className="compo-certifications-field">Manufacturer</span>{manufacturer}</th>
                  <td><span className="compo-certifications-field">Products</span>{products}</td>
                  <td><span className="compo-certifications-field">Competitors</span>{competitors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compo-certifications-credit">Line card content © 2026 Sourceability.</p>
      </div>
    </main>
  );
}
