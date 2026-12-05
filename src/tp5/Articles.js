import { Link } from 'react-router-dom';

function Articles() {
  return (
    <div>
      <h1>Liste des articles</h1>
      <ul>
        <li>
          Article 1 - <Link to="/articles/1">Afficher les détails</Link>
        </li>
        <li>
          Article 2 - <Link to="/articles/2">Afficher les détails</Link>
        </li>
      </ul>
    </div>
  );
}

export default Articles;