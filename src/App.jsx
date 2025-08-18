import { useState, useEffect } from 'react';
import axios from 'axios';
import { Header } from "./components/Header";
import { SearchBar } from "./components/SearchBar";
import { ImagesContainer } from './components/ImagesContainer';

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    searchImages('tecnologia');
  }, []);

  const searchImages = async (searchTerm) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Searching for:', searchTerm);
      const response = await axios.get('https://api.pexels.com/v1/search', {
        params: {
          query: searchTerm,
          per_page: 20
        },
        headers: {
          Authorization: import.meta.env.VITE_MY_API_KEY
        }
      });

      console.log('API Response:', response.data);
      
      if (response.data.photos) {
        setImages(response.data.photos);
      } else {
        setError('No se encontraron imágenes');
      }
    } catch (error) {
      console.error('Error fetching images:', error);
      setError(error.message);
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchTerm) => {
    searchImages(searchTerm);
  };

  const handleCategoryClick = (category) => {
    searchImages(category);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <SearchBar onSearch={handleSearch} onCategoryClick={handleCategoryClick} />
        <ImagesContainer images={images} loading={loading} error={error} />
      </main>
      <footer className="mt-auto py-4 border-t">
        <div className="container mx-auto px-4">
          <p className="text-sm text-center text-gray-500">
            Developed by Christopher Zambrano - Ecuador 
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
