import Navbar from "./components/Navbar.tsx";
import './App.css'
import Home from "./pages/Home.tsx";
import {useEffect, useState} from "react";


function App() {
    const [isBgDark, setBgDark] = useState(false);

    useEffect(() => {
        // Set it false only once after initial render
        setBgDark(false);
        console.log(isBgDark);
    }, []); // empty dependency array = run only once


    return (
        <>
            <Navbar isDark={isBgDark}/>

            <Home/>


        </>
    );
}

export default App
