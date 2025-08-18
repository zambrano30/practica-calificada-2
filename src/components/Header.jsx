export function Header() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src="/logo.png"
              alt="Image Gallery"
              className="size-40 w-auto"
            />
            <h1 className="text-4xl font-semibold text-gray-800">
              Image Gallery
            </h1>
          </div>

        </div>
      </div>
    </header>
  );
}
