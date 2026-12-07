import React, { useState } from 'react';
import { CloudUpload, Download, Mail, PackageCheck, Banknote } from 'lucide-react';
import { globalOfficesData } from '../data/compoCorporateData';
import '../styles/sell-excess.css';

const steps = [
  { icon: CloudUpload, title: 'Share your inventory', description: 'Send your stock list so Compo can review the parts and quantities.' },
  { icon: Mail, title: 'Review your options', description: 'The team can discuss an outright purchase or consignment based on your list.' },
  { icon: PackageCheck, title: 'Arrange shipment', description: 'Once terms are agreed, coordinate shipping and inspection with the inventory team.' },
  { icon: Banknote, title: 'Receive payment', description: 'Payment follows the purchase or consignment terms you agree to.' },
];

const inventoryEmail = globalOfficesData.find(office => office.id === 'hk').email;
const template = 'data:text/csv;charset=utf-8,MPN%2CManufacturer%2CQuantity%0D%0A';

export default function SellExcessPage() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [showEmailStep, setShowEmailStep] = useState(false);

  const selectFile = (files) => {
    if (!files.length) return;
    const selected = files[0];
    let validationError = '';

    if (files.length !== 1 || !/\.(xls|xlsx|csv)$/i.test(selected.name)) {
      validationError = 'Choose one XLS, XLSX or CSV file.';
    } else if (!selected.size || selected.size > 10_000_000) {
      validationError = 'Choose a non-empty file up to 10 MB.';
    }

    setFile(validationError ? null : selected);
    setError(validationError);
    setShowEmailStep(false);
  };

  return (
    <main className="compo-sell-excess">
      <div className="compo-container">
        <h1>Sell Excess Inventory</h1>
        <div className="compo-excess-layout">
          <ol className="compo-excess-steps">
            {steps.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <Icon size={24} aria-hidden="true" />
                <div><h2>{title}</h2><p>{description}</p></div>
              </li>
            ))}
          </ol>
          <div className="compo-excess-panel">
            <div className="compo-excess-drop" onDragOver={(event) => event.preventDefault()} onDrop={(event) => {
              event.preventDefault();
              selectFile(event.dataTransfer.files);
            }}>
              <CloudUpload size={42} aria-hidden="true" />
              <h2>Choose your inventory file</h2>
              <p>Drag and drop a file here or select one below.</p>
              <label className="compo-excess-picker">
                <input type="file" accept=".xls,.xlsx,.csv" onChange={(event) => {
                  selectFile(event.currentTarget.files);
                  event.currentTarget.value = '';
                }} />
                <span>Select File</span>
              </label>
              <p>Include MPN, manufacturer and quantity. XLS, XLSX or CSV, up to 10 MB.</p>
              {file && <p className="compo-excess-filename" role="status">{file.name}</p>}
              {error && <p className="compo-excess-error" role="alert">{error}</p>}
              <a className="compo-excess-template" href={template} download="compo-inventory-template.csv">
                <Download size={16} aria-hidden="true" /> Download Template
              </a>
            </div>
            <button type="button" className="compo-btn compo-btn-primary" disabled={!file} onClick={() => setShowEmailStep(true)}>
              Continue
            </button>
            {showEmailStep && (
              <div className="compo-excess-email" aria-live="polite">
                <p>Attach <strong>{file.name}</strong> to your draft before sending it to {inventoryEmail}.</p>
                <a href={`mailto:${inventoryEmail}?subject=Excess%20Inventory&body=${encodeURIComponent(`Hello Compo,\n\nPlease review my excess inventory list: ${file.name}\n\nThank you.`)}`}>Open email draft</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
