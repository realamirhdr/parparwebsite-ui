import * as React from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "./pages/Home.tsx";
import Portfolio from "./pages/Portfolio.tsx";
import {SliderProvider} from "./context/SliderContext.tsx";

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
        <Routes>
            <Route path="/" element={<App/>}>
                <Route index element={<Home/>}/>

                <Route path="/Portfolios" element={
                    <SliderProvider>
                        <Portfolio/>
                    </SliderProvider>
                }/>
            </Route>
        </Routes>
        {/*<StrictMode>*/}
        {/*    <App />*/}
        {/*</StrictMode>*/}
    </BrowserRouter>
)
