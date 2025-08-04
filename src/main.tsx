import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import * as React from "react";
import {BrowserRouter} from "react-router-dom";

if (import.meta.env.DEV) {
    const whyDidYouRender = await import('@welldone-software/why-did-you-render');
    whyDidYouRender.default(React, {
        trackAllPureComponents: true,
        trackHooks: true,
        collapseGroups: true,
    });
}


createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <StrictMode>
            <App />
        </StrictMode>,
    </BrowserRouter>

)
