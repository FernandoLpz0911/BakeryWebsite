import { Link } from 'react-router-dom';
import { useLanguage } from '../language';
import './cssfiles/footer.css';

const Footer = () => {
  const { text: { footer: text } } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <Link to="/" className="bakery-logo">Dulce Tentaciones</Link>

        <div className="footer-right-group">
          <div className="footer-links">
            <Link to="/PrivacyPolicy" className="nav-link">{text.privacy}</Link>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p className="copyright-text">© {currentYear} Dulce Tentaciones. {text.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;
