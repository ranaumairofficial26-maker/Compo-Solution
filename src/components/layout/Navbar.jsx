import React, { useState, useEffect } from 'react';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  Cpu,
  Layers,
  ShieldCheck,
  Activity,
  FileText,
  Radio,
  Cable,
  Wifi,
  Sparkles,
  Users,
  TrendingDown,
  PackageCheck,
  Zap,
  Microscope,
  Briefcase,
  Award
} from 'lucide-react';

import Logo from '../common/Logo';

const companyLinkedIn = 'https://hk.linkedin.com/company/compo-electronics-asia-limited';

function LinkedInIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.4c0-1.3-.5-2-1.5-2s-1.5.7-1.5 2V19h-3V9h2.9v1.3a3.5 3.5 0 0 1 2.8-1.5c2.2 0 3.3 1.4 3.3 4Z" /></svg>;
}

export default function Navbar({ onOpenQuote, onOpenSearch, currentPage = 'home', onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page, e) => {
    if (page && onNavigate) {
      if (e) e.preventDefault();
      onNavigate(page);
      setMobileMenuOpen(false);
    }
  };

  const handleDropdownClick = (item, event) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (item.action) {
      handleNavClick(item.action, event);
    } else if (item.href?.startsWith('#')) {
      event.preventDefault();
      const scrollToSection = () => document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
      if (currentPage !== 'home') {
        handleNavClick('home', event);
        setTimeout(scrollToSection, 150);
      } else {
        scrollToSection();
      }
    }
  };

  const navLinks = [
    {
      name: 'Home',
      id: 'home',
      active: currentPage === 'home'
    },
    {
      name: 'Team',
      id: 'team',
      active: currentPage === 'team'
    },
    {
      name: 'Products',
      hasDropdown: true,
      items: [
        { label: 'Semiconductors & ICs', desc: 'MCUs, DSPs, Memory, Power ICs', icon: Cpu },
        { label: 'Passive Components', desc: 'High-Q MLCCs, Resistors, Inductors', icon: Layers },
        { label: 'Connectors & Interconnect', desc: 'Automotive, Headers, Terminal blocks', icon: Cable },
        { label: 'Sensors & Transducers', desc: 'Pressure, MEMS, Thermal, Gas sensors', icon: Radio },
      ]
    },
    {
      name: 'Business Models',
      hasDropdown: true,
      items: [
        { label: '6 Main Business Pillars', desc: 'Shortage, Excess, BOM, Franchised, Scheduling Services, PPV', icon: Zap, href: '#main-business' },
        { label: 'EXCESS Inventory Recovery', desc: 'Slow moving inventory, Electronic overstock and excess electronic inventory', icon: PackageCheck, href: '#business-models' },
        { label: 'PPV Cost-Down Sourcing', desc: '10–35% BOM price reduction & hedge purchasing', icon: TrendingDown, href: '#business-models' },
      ]
    },
    {
      name: 'Franchise',
      id: 'franchise',
      active: currentPage === 'franchise'
    },
    {
      name: 'Sell Excess',
      id: 'sell-excess',
      active: currentPage === 'sell-excess'
    },
    {
      name: 'About Us',
      hasDropdown: true,
      items: [
        { label: 'Company Overview & Milestones', desc: '23Y+ heritage (2003-2026), $400M+ sales', icon: ShieldCheck, href: '#company-overview' },
        { label: 'Meet Our Expert Team', desc: 'Executive leadership & sourcing desks', icon: Users, action: 'team' },
        { label: 'Certifications & Memberships', desc: 'Technology line card', icon: Award, action: 'certifications' },
        { label: 'Careers & Opportunities', desc: 'Explore Compo on LinkedIn', icon: Briefcase, href: companyLinkedIn },
        { label: 'Follow us on LinkedIn', icon: LinkedInIcon, href: companyLinkedIn },
        { label: 'Global Offices & Hubs', desc: 'Hong Kong, Shen Zhen, Suzhou, Nanjing, Guangzhou, Shanghai, Longyan, Huizhou, Singapore, Vietnam, USA, UK, EU', icon: Wifi, href: '#global-offices' },
      ]
    },
    {
      name: 'Quality',
      hasDropdown: true,
      items: [
        { label: '8-Step QC Flow Pipeline', desc: 'Incoming receiving to international dispatch', icon: Activity, href: '#quality' },
        { label: 'Material QC Inspection', desc: '8-step appearance & physical verification', icon: ShieldCheck, href: '#quality' },
        { label: '8 Lab Testing Machines', desc: 'X-Ray, Decap, SEM & 3D Microscopy', icon: Microscope, href: '#quality' },
        { label: 'ISO & Aerospace Certifications', desc: 'ISO 9001, 14001, 45001, 13485, AS9120', icon: Award, href: '#quality' },
      ]
    },
    {
      name: 'Insights',
      hasDropdown: true,
      items: [
        { label: 'Market Intelligence Reports', desc: 'Lead time trends & price analysis', icon: FileText },
        { label: 'Industry Articles & News', desc: 'Semiconductor supply chain insights', icon: Sparkles },
      ]
    }
  ];

  return (
    <header className={`compo-navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="compo-navbar-container">

        {/* LOGO */}
        <a
          href="#"
          className="compo-logo"
          aria-label="COMPO Electronics Home"
          onClick={(e) => handleNavClick('home', e)}
        >
          <Logo variant="white" />
        </a>

        {/* DESKTOP NAV MENU */}
        <nav className="compo-nav-desktop" aria-label="Main Navigation">
          <ul className="compo-nav-list">
            {navLinks.map((item, idx) => (
              <li
                key={idx}
                className={`compo-nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
                onFocus={() => item.hasDropdown && setActiveDropdown(item.name)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setActiveDropdown(null);
                }}
              >
                <a
                  href={item.href || (item.id ? `#${item.id}` : '#')}
                  className={`compo-nav-link ${item.active ? 'active' : ''}`}
                  aria-expanded={item.hasDropdown ? activeDropdown === item.name : undefined}
                  onClick={(event) => {
                    if (item.id) handleNavClick(item.id, event);
                    if (item.hasDropdown) {
                      event.preventDefault();
                      setActiveDropdown(item.name);
                    }
                  }}
                >
                  <span>{item.name}</span>
                  {item.hasDropdown && (
                    <ChevronDown size={14} className="compo-dropdown-chevron" />
                  )}
                </a>

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === item.name && (
                  <div className="compo-dropdown-menu">
                    <div className="compo-dropdown-grid">
                      {item.items.map((sub, sIdx) => {
                        const IconComponent = sub.icon;
                        return (
                          <a
                            key={sIdx}
                            href={sub.href || "#"}
                            className="compo-dropdown-item"
                            onClick={(e) => handleDropdownClick(sub, e)}
                          >
                            <div className="compo-dropdown-icon">
                              <IconComponent size={18} />
                            </div>
                            <div className="compo-dropdown-text">
                              <div className="compo-dropdown-title">{sub.label}</div>
                              <div className="compo-dropdown-desc">{sub.desc}</div>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* HEADER ACTIONS */}
        <div className="compo-nav-actions">
          <a
            className="compo-search-trigger compo-linkedin-link"
            href={companyLinkedIn}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Compo Electronics on LinkedIn"
            title="Follow us on LinkedIn"
          >
            <LinkedInIcon />
          </a>

          {/* Search Trigger Button */}
          <button
            className="compo-search-trigger"
            onClick={onOpenSearch}
            title="Search Components"
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          {/* Request a Quote Button */}
          <button
            className="compo-btn compo-btn-primary"
            onClick={onOpenQuote}
          >
            Request a Quote
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            className="compo-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="compo-mobile-drawer">
          <div className="compo-mobile-nav">
            {navLinks.map((item, idx) => (
              <div key={idx} className="compo-mobile-nav-group">
                {item.hasDropdown ? (
                  <details>
                    <summary className="compo-mobile-nav-link">{item.name} <ChevronDown size={15} /></summary>
                    {item.items.filter(sub => sub.href || sub.action).map(sub => (
                      <a key={sub.label} href={sub.href || `#${sub.action}`} className="compo-mobile-nav-link compo-mobile-sub-link" onClick={(e) => handleDropdownClick(sub, e)}>
                        {sub.label}
                        {sub.icon === LinkedInIcon && <LinkedInIcon size={16} />}
                      </a>
                    ))}
                  </details>
                ) : <a
                  href={item.href || `#${item.id}`}
                  className={`compo-mobile-nav-link ${item.active ? 'active' : ''}`}
                  onClick={(e) => {
                    if (item.id) {
                      handleNavClick(item.id, e);
                    } else {
                      setMobileMenuOpen(false);
                    }
                  }}
                >
                  <span>{item.name}</span>
                  {item.active && <span className="text-cyan-400 font-bold">&bull;</span>}
                </a>}
              </div>
            ))}
            <div className="compo-mobile-actions">
              <button
                className="compo-btn compo-btn-outline w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
              >
                Search Part Numbers
              </button>
              <button
                className="compo-btn compo-btn-primary w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
