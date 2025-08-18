export function ImagesContainer({ images, loading, error }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm text-gray-500">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Cargando imágenes...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <p className="text-gray-500 mb-2">No se pudieron cargar las imágenes</p>
          <p className="text-sm text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!images?.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <p className="text-gray-500 mb-2">No se encontraron resultados</p>
          <p className="text-sm text-gray-400">Intenta con otros términos de búsqueda</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {images.map((image) => (
          <div 
            key={image.id} 
            className="relative break-inside-avoid"
          >
            <img
              src={image.src.medium}
              alt={image.alt}
              className="w-full h-auto rounded-lg"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-200">
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent rounded-b-lg">
                <p className="text-white text-sm">{image.photographer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  
}