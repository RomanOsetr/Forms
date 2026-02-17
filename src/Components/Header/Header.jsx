
import "./Header.css";
import Navigation from "../Navigation/Navigation";
import logo from "../../assets/logo.png";


export default function Header() {
    return (
        <header>
            <div className="logo">
                <img src={logo} alt="" />
            </div>
            <nav>
                <Navigation />
            </nav>
            <button>Приєднатися</button>
            
        </header>
    );
}