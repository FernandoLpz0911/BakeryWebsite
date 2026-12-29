import { Link } from 'react-router-dom';
import { useLanguage } from '../language';

const NotFound = () => {
  const { text: { notFound: text } } = useLanguage();
  return (
    <main className="message-page">
      <h1 className="section-heading">{text.heading}</h1>
      <p>{text.text}</p>
      <Link to="/FoodDisplay" className="product-cta-button">{text.link}</Link>
    </main>
  );
};

export default NotFound;
