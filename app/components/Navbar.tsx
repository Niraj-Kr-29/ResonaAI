import type {JSX} from "react";
import {Link} from "react-router/internal/react-server-client";

const Navbar = (): JSX.Element => {
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="trxt-2xl font-bold text-gradient">RESONA</p>
            </Link>
            <Link to="/upload" className="primary-button w-fit">
                Upload Resume
            </Link>
        </nav>
    )
}
export default Navbar;