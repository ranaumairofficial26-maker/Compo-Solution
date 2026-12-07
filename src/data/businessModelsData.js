export const businessModels = [
  {
    id: 'excess',
    tag: 'SURPLUS ASSET RECOVERY',
    title: 'EXCESS Inventory Recovery',
    subtitle: 'Slow moving inventory, Electronic overstock and excess electronic inventory.',
    image: '/business-models/excess-inventory.jpg',
    badge: 'ESD Warehouse Logistics',
    icon: 'PackageCheck',
    color: 'emerald',
    keyStats: [
      { num: 120, prefix: '$', suffix: 'M+', label: 'Recovered Capital' },
      { num: 24, suffix: 'h', label: 'Valuation SLA' },
      { num: 100, suffix: '%', label: 'Channel Privacy' }
    ],
    features: [
      {
        step: '01',
        title: 'Outright Cash Lot Buyout',
        desc: 'Immediate full purchase & freight collection for rapid balance-sheet clearing.'
      },
      {
        step: '02',
        title: 'High-Yield Consignment Model',
        desc: 'Stored in ISO 9001 ESD hubs & marketed to 5,000+ buyers for up to 85% return.'
      },
      {
        step: '03',
        title: 'Real-Time Revenue Sharing',
        desc: 'Live transparent portal tracking with automated monthly profit disbursements.'
      },
      {
        step: '04',
        title: 'Zero Scrap & ESG Compliance',
        desc: 'Responsible lifecycle management compliant with global WEEE standards.'
      }
    ],
    ctaText: 'Submit Excess Inventory List',
    ctaAction: 'excess'
  },
  {
    id: 'ppv',
    tag: 'BOM COST OPTIMIZATION',
    title: 'PPV (Purchase Price Variance) Solutions',
    subtitle: 'Procure production BOM components 15%–35% below contract prices.',
    image: '/business-models/ppv-sourcing.jpg',
    badge: 'Trading & Arbitrage Desk',
    icon: 'TrendingDown',
    color: 'cyan',
    keyStats: [
      { num: 28, suffix: '%', label: 'Average BOM Savings' },
      { num: 50000, suffix: '+', label: 'Tracked Active Parts' },
      { num: 100, suffix: '%', label: 'Factory CoC Traceable' },
    ],
    features: [
      {
        step: '01',
        title: 'Spot-Market Arbitrage Sourcing',
        desc: 'Capture regional price variances for active ICs 15% to 35% below book price.'
      },
      {
        step: '02',
        title: 'Tier-1 Factory Lot Allocations',
        desc: 'Direct access to OEM/EMS manufacturing surpluses in sealed original packaging.'
      },
      {
        step: '03',
        title: 'Full In-House QA Guarantee',
        desc: '100% inspected in our testing labs with optical, X-ray & parametric verification.'
      },
      {
        step: '04',
        title: 'Scheduled JIT Deliveries',
        desc: 'Lock in spot pricing with 6 to 12 months scheduled deliveries and price protection.'
      }
    ],
    ctaText: 'Request PPV Cost-Down Analysis',
    ctaAction: 'ppv'
  }
];
