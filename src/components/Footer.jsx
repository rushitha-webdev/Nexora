import React from 'react';

export default function Footer() {
  return (
    <footer className="auth-footer">
      <p className="footer-copy">
        &copy; {new Date().getFullYear()} NEXORA Technologies, Inc. All rights reserved.
      </p>
      <p className="footer-note">Interactive UI preview &middot; No backend connected</p>
    </footer>
  );
}
