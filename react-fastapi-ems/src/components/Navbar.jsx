import {Link} from "react-router-dom";

export default function Navbar() {
    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                {/*left side website title*/}
                <a className="navbar-brand" href="/">EMS website</a>
                {/*right side links*/}
                <div>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Employees</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/departments">Departments</Link>
                        </li>
                    </ul>
                </div>
            </div>
            

        </nav>
    )

}