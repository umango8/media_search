import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";
import { fetchPhotos } from "../api/MediaAPI";

const SearchBar = () => {
  const [text, settext] = useState("");

  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    // settext("");
    // getData(text);
  };

//   const getData = async (search) => {
//     console.log(search);
    
//     const data = await fetchPhotos(search);
//     console.log(data);
//   };

  return (
    <div className="flex items-center justify-center  bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="flex items-center w-full max-w-md bg-white border border-gray-200 rounded-full shadow-sm px-4 py-2"
      >
        <input
          type="text"
          placeholder="Search..."
          value={text}
          onChange={(e) => settext(e.target.value)}
          className="grow   bg-transparent outline-none text-gray-700 placeholder-gray-400"
        />

        <button
          type="submit"
          className="ml-2 px-4 py-1 text-sm text-white bg-black rounded-full hover:bg-gray-800 transition"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
