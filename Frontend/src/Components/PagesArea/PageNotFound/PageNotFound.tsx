import { NavLink } from "react-router-dom";

export function PageNotFound() {
    return (
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <h1 style={{ fontWeight: 500 }}>Page not found</h1>
            <NavLink to="/home">Back to the chat</NavLink>
        </div>
    );
}
