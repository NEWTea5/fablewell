function Header({ brandName }) {
return (
    <header>
    <nav className="navbar navbar-expand-lg navbar-dark navbar-fable px-4">
        <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="#home">
            {brandName}
        </a>
        <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#fableNav"
            aria-controls="fableNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
        >
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="fableNav">
            <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
                <a className="nav-link" href="#stories">Stories</a>
            </li>
            <li className="nav-item">
                <a className="nav-link" href="#draft">Draft</a>
            </li>
            <li className="nav-item">
                <a className="btn btn-fable btn-sm ms-lg-2 mt-2 mt-lg-0" href="#signup">
                Sign Up
                </a>
            </li>
            </ul>
        </div>
        </div>
    </nav>
    </header>
);
}

export default Header;