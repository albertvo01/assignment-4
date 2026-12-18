import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar" aria-label="Main Navigation">
            <ul className="navbar-list">
                <li>
                    <NavLink to="/" end>
                        Plan Trip
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/status" end>
                        Trip Status
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/support" end>
                        Help
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/access" end>
                        Settings
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar;