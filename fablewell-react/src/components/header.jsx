function Header({ brandName, activePage, onNavigate }) {
    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark navbar-fable px-5">
                <div className="container-fluid">
                    <a className="navbar-brand fw-bold" href="#stories" onClick={(e) => {e.preventDefault(); onNavigate('stories');}}>
                        {brandName}
                    </a>

                    <div className="d-flex align-items-center gap-4 ms-auto">
                        <a className={`nav-link ${
                            activePage === 'stories' ? 'text-white fw-bold text-decoration-underline' : 'text-light'}`} href="#stories" onClick={(e) => {e.preventDefault();
                                onNavigate('stories');
                            }}>
                                Stories
                        </a>
                        <a className={`nav-link ${
                            activePage === 'draft' ? 'text-white fw-bold text-decoration-underline' : 'text-light'
                        }`} href="#draft" onClick={(e) => {e.preventDefault(); onNavigate('draft');
                        }}>
                            Draft
                        </a>
                        <button type="button" className="btn btn-fable btn-sm">Sign Up</button>
                    </div>
                </div>
            </nav>
        </header>
    )
}
export default Header;