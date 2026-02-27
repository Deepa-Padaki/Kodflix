const Footer = () => {
  const footerLinks = [
    ['Audio Description', 'Investor Relations', 'Legal Notices'],
    ['Help Center', 'Jobs', 'Cookie Preferences'],
    ['Gift Cards', 'Terms of Use', 'Corporate Information'],
    ['Media Center', 'Privacy', 'Contact Us']
  ];

  return (
    <footer className="footer">
      <div className="footer-social">
        <span className="social-icon">📘</span>
        <span className="social-icon">🐦</span>
        <span className="social-icon">📸</span>
        <span className="social-icon">▶️</span>
      </div>
      <div className="footer-links">
        {footerLinks.map((column, index) => (
          <div key={index} className="footer-column">
            {column.map((link, linkIndex) => (
              <a key={linkIndex} href="#" className="footer-link">
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
      <button className="footer-service-code">Service Code</button>
      <p className="footer-copyright">© 2024 Netflix Clone - Kodflix</p>
    </footer>
  );
};

export default Footer;
