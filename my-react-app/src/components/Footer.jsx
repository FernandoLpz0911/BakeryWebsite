import { Link } from 'react-router-dom';
import './cssfiles/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear(); // get year as we update the footer

  return (
    <footer className="footer">
      <div className="footer-container">
        <Link to="/" className="bakery-logo">Dulce Tentaciones</Link>

        <div className="footer-right-group">
          <div className="footer-links">
            <Link to="/PrivacyPolicy" className="nav-link">PRIVACY POLICY</Link>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p className="copyright-text">© {currentYear} Dulce Tentaciones. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
