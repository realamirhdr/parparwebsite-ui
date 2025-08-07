import Navbar from "./components/Navbar.tsx";
import './App.css'
import Home from "./pages/Home.tsx";
import {NavbarProvider} from "./context/NavbarContext.tsx";


function App() {



    return (
        <>
            <NavbarProvider>
                <Navbar/>

                <Home/>
            </NavbarProvider>

        </>
    );
}

export default App
