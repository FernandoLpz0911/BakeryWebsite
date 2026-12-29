import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main className="message-page">
      <h1 className="section-heading">Page not found</h1>
      <p>We could not find that page. It may have moved.</p>
      <Link to="/FoodDisplay" className="product-cta-button">See our baked goods</Link>
    </main>
  );
};

export default NotFound;
