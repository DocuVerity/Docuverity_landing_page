import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link className="brand footer-brand" to="/">
          <BrandMark />
          <span className="brand-copy">
            <strong>DocuVerity</strong>
            <small>Automotive Verification Platform</small>
          </span>
        </Link>
        <p className="footer-summary">
          Configurable automotive document extraction, cryptographic verification, and credential processing.
        </p>
        <div className="footer-links">
          <Link to="/#capabilities">Capabilities</Link>
          <Link to="/#workflow">Workflow</Link>
          <Link to="/#performance">Performance</Link>
          <Link to="/#use-cases">Use cases</Link>
          <Link to="/login">Member Portal</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} DocuVerity</span>
        <span>Configurable document verification and workflow automation</span>
      </div>
    </footer>
  );
}

