import '../index.css'
import '../App.css'
import {useLocation, useNavigate} from "react-router-dom";
import { useNavbar } from "../context/NavbarContext.tsx"


export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const { textColor } = useNavbar()

    const handleNavClick = (sectionId: string) => {
        if (location.pathname === "/") {
            document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
        } else {
            navigate(`/#${sectionId}`);
        }
    }
    return (
        <>
            <nav className="text-black fixed top-0 right-0 left-0 z-50 w-full">
                <div className="flex justify-between items-center px-10 py-4">

                    {/* Logo */}
                    <img src="logo.png" alt="Logo" onClick={() => handleNavClick("Home")} className="h-8"/>

                    {/* Page Links */}
                    <ul className={`flex space-x-8  transition-colors duration-500 ${textColor !== "white" ? "text-white" : "text-black"}`}>
                        <button onClick={() => handleNavClick("Home")}>Home</button>
                        <button onClick={() => handleNavClick("Portfolios")}>Portfolios</button>
                        <button onClick={() => handleNavClick("About")}>About</button>
                        <button>Contact</button>
                    </ul>
                </div>
            </nav>
        </>
    );
}