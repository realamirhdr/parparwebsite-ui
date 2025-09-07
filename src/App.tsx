import Navbar from "./components/Navbar.tsx";
import './App.css'
import {NavbarProvider} from "./context/NavbarContext.tsx";
import {Outlet} from "react-router-dom";


function App() {



    return (
        <>
            <NavbarProvider>
                <Navbar/>

                <Outlet />
            </NavbarProvider>
        </>
    );
}

export default App
