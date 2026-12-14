import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { applyCssImages, isFileProtocol, routerBasename } from './lib/runtime';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './styles/global.css';
import App from './App';
// Opened from disk (file://) there is no server to resolve /about etc., so use #/about routes instead.
const Router = isFileProtocol ? HashRouter : BrowserRouter;
applyCssImages();
createRoot(document.getElementById('root')!).render(<React.StrictMode><Router basename={isFileProtocol ? undefined : routerBasename}><App/></Router></React.StrictMode>);
