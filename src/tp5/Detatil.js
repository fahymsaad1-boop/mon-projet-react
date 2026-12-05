import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Detatil() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [articleTitle, setArticleTitle] = useState('');

  useEffect(() => {
    setArticleTitle('');

    const timer = setTimeout(() => {
      if (id === '1') {
        setArticleTitle('Titre du premier article');
      } else if (id === '2') {
        setArticleTitle('Titre du deuxième article');
      } else {
        setArticleTitle(`Titre de l'article #${id}`);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  function handleDeleteAndRedirect() {
    console.log('Article supprimé !');
    navigate('/articles');
  }

  return (
    <div>
      <h2>Détail de l'article #{id}</h2>
      <p>{articleTitle || 'Chargement...'}</p>
      <button onClick={handleDeleteAndRedirect}>Supprimer l'Article</button>
    </div>
  );
}

export default Detatil;