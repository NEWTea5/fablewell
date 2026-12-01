function Footer({ year, siteName }) {
    return (
        <footer className="footer-fable text-center py-3 mt-auto">
            <p className="mb-0">
                &copy; {year} {siteName}. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;