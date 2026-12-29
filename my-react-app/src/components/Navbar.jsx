import { Link } from 'react-router-dom';
import { useLanguage } from '../language';
import './cssfiles/navbar.css';

const LANGUAGES = [['en', 'English'], ['es', 'Español']];

const Navbar = () => {
  const { language, setLanguage, text: { nav: text } } = useLanguage();
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="nav-left-group">
          <Link to="/" className="nav-link">{text.home}</Link>
          <Link to="/FoodDisplay" className="nav-link">{text.menu}</Link>
        </div>

        <Link to="/">
          <img src="/images/BakeryLogo.jpg" alt="Dulce Tentaciones" className="bakery-image" />
        </Link>

        <div className="nav-right-group">
          <Link to="/About" className="nav-link">{text.about}</Link>
          <Link to="/Contact" className="nav-link">{text.contact}</Link>
        </div>

        <div className="nav-languages" role="group" aria-label={text.language}>
          {LANGUAGES.map(([code, name]) => (
            <button key={code} type="button" lang={code} aria-label={name} aria-pressed={language === code} onClick={() => setLanguage(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
