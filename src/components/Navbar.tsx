import '../index.css'
import '../App.css'
import {useLocation, useNavigate} from "react-router-dom";
import {useNavbar} from "../context/NavbarContext.tsx"
import {useEffect, useState} from "react";


export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const {textColor, hideOnScroll} = useNavbar()

    const [show, setShow] = useState(true);
    const [lastScroll, setLastScroll] = useState(0);

    const handleNavClick = (sectionId: string) => {
        if (location.pathname === "/") {
            // Already on homepage → smooth scroll
            document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        } else {
            // Coming from another page → jump instantly
            document.documentElement.classList.add("instant-scroll");

            navigate(`/#${sectionId}`); // your router navigation
            // Remove the class after navigation so next clicks use smooth
            setTimeout(() => {
                document.documentElement.classList.remove("instant-scroll");
            }, 100);
        }
    }

    useEffect(() => {
        if (!location.pathname.startsWith("/Portfolios")) return;

        if (!hideOnScroll) return;

        const handleScroll = () => {
            const current = window.scrollY;
            setShow(current < lastScroll); // show if scrolling up
            setLastScroll(current);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [hideOnScroll, lastScroll]);

    return (
        <>
            <nav className={`text-black fixed top-0 right-0 left-0 z-50 w-full transform transition-transform duration-300 ease-in-out ${
                show ? "translate-y-0" : "-translate-y-full"
            }`}>
                <div className="flex justify-between items-center px-10 py-4">

                    {/* Logo */}
                    <img src="logo.png" alt="Logo" onClick={() => handleNavClick("Home")} className="h-8"/>

                    {/* Page Links */}
                    <ul className={`flex space-x-8  transition-colors duration-500 ${textColor !== "white" ? "text-white" : "text-black"}`}>
                        <button onClick={() => handleNavClick("Hero")}>Home</button>
                        <button onClick={() => handleNavClick("Portfolios")}>Portfolios</button>
                        <button onClick={() => handleNavClick("About")}>About</button>
                        <button>Contact</button>
                    </ul>
                </div>
            </nav>
        </>
    );
}