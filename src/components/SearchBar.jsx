export function SearchBar() {
  return (
    <>
      <form
        className=" md:top-45  lg:top-60 flex justify-center items-center mt-4 "
        action=""
      >
        <input
          type="text"
          placeholder="Escriba algo"
          className="text-white md:text-[10px] lg:text-[15px] border rounded-2xl px-4 py-1 lg:px-8"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6 dark:text-white ml-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </form>
      <div className="text-black m-8  flex justify-center max-w-[100%] gap-6 md:gap-20">
        <button className="bg-gray-300 py-0.5 px-2 gap-4 rounded w-25">Food</button>
        <button className="bg-gray-300 py-0.5 px-2 gap-4 rounded w-25 ">Pets</button>
        <button className="bg-gray-300 py-0.5 px-2 gap-4 rounded w-25 ">Mountain</button>
        <button className="bg-gray-300 py-0.5 px-2 gap-4 rounded w-25 ">People</button>
      </div>
    </>
  );
}
