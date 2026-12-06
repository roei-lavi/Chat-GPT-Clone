import { NavLink } from "react-router-dom";
import "./Menu.css";

export function Menu() {
    return (
        <nav className="Menu">
            <NavLink to="/home" className="brand">Lavi Chat</NavLink>
            <div className="links">
                <NavLink to="/home">Home</NavLink>
                <NavLink to="/about">About</NavLink>
            </div>
        </nav>
    );
}
