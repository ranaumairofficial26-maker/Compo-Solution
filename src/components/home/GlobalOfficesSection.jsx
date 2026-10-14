import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Globe2, 
  Building2, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  ExternalLink,
  CheckCircle2,
  Navigation
} from 'lucide-react';
import { globalOfficesData } from '../../data/compoCorporateData';

export default function GlobalOfficesSection({ onOpenQuote }) {
  const [activeRegion, setActiveRegion] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const regions = [
    { id: 'all', label: 'All Global Hubs (12)' },
    { id: 'Greater China', label: 'Greater China (8)' },
    { id: 'Asia-Pacific', label: 'Asia-Pacific (2)' },
    { id: 'Americas', label: 'Americas (1)' },
    { id: 'Europe', label: 'Europe (2)' }
  ];

  const filteredOffices = globalOfficesData.filter(office => {
    if (activeRegion === 'all') return true;
    return office.region === activeRegion;
  });

  const handleCopyAddress = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="compo-section compo-offices-section" id="global-offices">
      {/* Background High-Tech Grid & Aurora */}
      <div className="compo-offices-bg-aurora"></div>

      <div className="compo-container">
        
        {/* Section Header */}
        <div className="compo-offices-header text-center reveal-on-scroll">
          <div className="compo-offices-tag">
            <Globe2 size={15} className="text-cyan-400" />
            <span>GLOBAL FOOTPRINT • 20+ SERVICE STATIONS</span>
          </div>
          <h2 className="compo-offices-title">
            Global Offices &amp; <span className="compo-title-highlight-cyan">Distribution Hubs</span>
          </h2>
          <p className="compo-offices-desc">
            With centralized headquarters in <strong>Hong Kong</strong> and strategic regional hubs across <strong>Shenzhen, Suzhou, Nanjing, Guangzhou, Shanghai, Longyan, Huizhou, Singapore, Bacning (Vietnam), Dallas (USA), the UK, and the EU</strong>, COMPO Electronics powers 24/7 localized sourcing and zero-delay global delivery.
          </p>

          {/* Quick Metrics Bar */}
          <div className="compo-offices-metrics-bar">
            <div className="compo-off-metric">
              <span className="compo-off-metric-num">20+</span>
              <span className="compo-off-metric-lbl">Global Service Stations</span>
            </div>
            <div className="compo-off-metric-sep"></div>
            <div className="compo-off-metric">
              <span className="compo-off-metric-num">12</span>
              <span className="compo-off-metric-lbl">Metropolitan Tech Hubs</span>
            </div>
            <div className="compo-off-metric-sep"></div>
            <div className="compo-off-metric">
              <span className="compo-off-metric-num">24/7</span>
              <span className="compo-off-metric-lbl">Multi-Timezone Sourcing Desk</span>
            </div>
            <div className="compo-off-metric-sep"></div>
            <div className="compo-off-metric">
              <span className="compo-off-metric-num">24-48h</span>
              <span className="compo-off-metric-lbl">Expedited Global Logistics</span>
            </div>
          </div>

          {/* Region Tabs */}
          <div className="compo-offices-tabs">
            {regions.map(r => (
              <button
                key={r.id}
                className={`compo-offices-tab-btn ${activeRegion === r.id ? 'active' : ''}`}
                onClick={() => setActiveRegion(r.id)}
              >
                <span>{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Offices Showcase Grid */}
        <div className="compo-offices-grid reveal-stagger">
          {filteredOffices.map((office) => {
            const isCopied = copiedId === office.id;
            const isHQ = office.id === 'hk';

            return (
              <div 
                key={office.id} 
                className={`compo-office-card ${isHQ ? 'compo-office-hq-card' : ''}`}
              >
                {/* Top Badge & City Header */}
                <div className="compo-office-card-top">
                  <div className="compo-office-title-wrap">
                    <div className="compo-office-pin-wrap">
                      <MapPin size={18} className={isHQ ? 'text-cyan-400' : 'text-blue-400'} />
                    </div>
                    <div>
                      <div className="compo-office-city-row">
                        <h3 className="compo-office-city">{office.city}</h3>
                        <span className={`compo-office-badge ${isHQ ? 'hq-badge' : ''}`}>
                          {office.tag}
                        </span>
                      </div>
                      <span className="compo-office-role">{office.role}</span>
                    </div>
                  </div>
                </div>

                {/* Highlight Strip */}
                <div className="compo-office-highlight-box">
                  <Sparkles size={13} className="text-cyan-400 flex-shrink-0" />
                  <span>{office.highlight}</span>
                </div>

                {/* Details List */}
                <div className="compo-office-details">
                  {/* Address */}
                  <div className="compo-office-detail-item">
                    <Navigation size={15} className="compo-detail-icon text-cyan-400" />
                    <div className="compo-detail-content">
                      <span className="compo-detail-label">Office Address</span>
                      <p className="compo-detail-text">{office.address}</p>
                      <button 
                        className="compo-copy-address-btn"
                        onClick={() => handleCopyAddress(office.id, office.address)}
                        title="Copy Address"
                      >
                        {isCopied ? (
                          <>
                            <CheckCircle2 size={12} className="text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Phone */}
                  {office.tel && (
                    <div className="compo-office-detail-item">
                      <Phone size={15} className="compo-detail-icon text-emerald-400" />
                      <div className="compo-detail-content">
                        <span className="compo-detail-label">Direct Line / Hub Tel</span>
                        <a href={`tel:${office.tel.replace(/\s+/g, '')}`} className="compo-detail-link">
                          {office.tel}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  {office.email && (
                    <div className="compo-office-detail-item">
                      <Mail size={15} className="compo-detail-icon text-sky-400" />
                      <div className="compo-detail-content">
                        <span className="compo-detail-label">Regional Desk Email</span>
                        <a href={`mailto:${office.email}`} className="compo-detail-link compo-email-link">
                          {office.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Hours */}
                  {office.hours && (
                    <div className="compo-office-detail-item">
                      <Clock size={15} className="compo-detail-icon text-amber-400" />
                      <div className="compo-detail-content">
                        <span className="compo-detail-label">Operating Hours</span>
                        <span className="compo-detail-sub">{office.hours}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="compo-office-card-footer">
                  <button 
                    className="compo-office-contact-btn"
                    onClick={onOpenQuote}
                  >
                    <span>Connect with {office.city} Desk</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                {/* Glow border effect */}
                <div className="compo-office-glow-beam"></div>
              </div>
            );
          })}
        </div>

        {/* Global Logistics Hub Banner */}
        <div className="compo-offices-bottom-banner reveal-on-scroll">
          <div className="compo-offices-banner-inner">
            <div className="compo-offices-banner-left">
              <div className="compo-offices-banner-icon">
                <Building2 size={26} className="text-cyan-400" />
              </div>
              <div>
                <h4 className="compo-offices-banner-title">
                  Require Buffer Stocking or Dedicated Hub Delivery in Your Region?
                </h4>
                <p className="compo-offices-banner-sub">
                  Our regional account directors establish customized Vendor-Managed Inventory (VMI), safety buffer stock, and local currency invoicing.
                </p>
              </div>
            </div>

            <div className="compo-offices-banner-actions">
              <button 
                className="compo-btn compo-btn-primary compo-btn-glow"
                onClick={onOpenQuote}
              >
                <span>Request Regional Sourcing</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
