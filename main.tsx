// ═══════════════════════════════════════════════════════
// clArIty — Application Entry Point
// Mounts the ClarityApp into the DOM
// ═══════════════════════════════════════════════════════

import React from 'react';
import ReactDOM from 'react-dom/client';
import ClarityApp from './ClarityApp';

const mountPoint = document.getElementById('root');
if (!mountPoint) {
  throw new Error("Could not find root element to mount to");
}

const appRoot = ReactDOM.createRoot(mountPoint);
appRoot.render(
  <React.StrictMode>
    <ClarityApp />
  </React.StrictMode>
);
