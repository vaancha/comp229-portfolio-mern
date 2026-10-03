function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>© {currentYear} Vaancha Pandey. Built with React.</p>
    </footer>
  );
}

export default Footer;