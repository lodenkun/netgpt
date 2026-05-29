import React, { useRef } from "react";
import { API_Options, Search_Movie } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addSearchMovie, addSelectedMovie } from "../store/movieSlice";

const SearchSection = () => {
  const inputref = useRef();
  const dispatch = useDispatch()
  const searchmovie = useSelector((store)=>store?.movie?.searchMovie)
  const filterSearchmovie = searchmovie?.filter((movie)=> /^[A-Za-z0-9\s:,'-.!?()]+$/.test(
      movie.title))
  const handleSearch = async() => {
    if(!inputref?.current?.value.trim()) return

    const response = await fetch(Search_Movie + inputref.current.value, API_Options)
    const json_res = await response.json()
    dispatch(addSearchMovie(json_res?.results))
  };

  const handleClick =(res)=>{
    inputref.current.value = res.title
    dispatch(addSelectedMovie(res))
    dispatch(addSearchMovie([]))
  }
  return (
    <div className="mainSearchSection relative">
    <div className="searchSection">
      <input
        ref={inputref}
        onChange={handleSearch}
        autoFocus
        type="text"
        className=" w-130 py-3 px-3 rounded-2xl text-black bg-white"
        placeholder="Search any Movie ..."
      />

      <i
        onClick={handleSearch}
        className="fa-solid fa-magnifying-glass text-lg cursor-pointer hover:text-white hover:bg-black transition-all duration-200 text-black bg-white p-3 rounded-lg relative right-12"
      ></i>
    </div>
    {
       filterSearchmovie?.length>0 &&  
    <div className="Suggestionbox absolute top-13 ms-1 bg-white w-127 rounded-sm max-h-60 overflow-auto p-1 ">
        <ul className="list-none">
        {filterSearchmovie?.map((res)=>{
            return (
                <>
                    <li onClick={()=>handleClick(res)} className="font-medium text-lg hover:bg-gray-400 cursor-pointer py-2 rounded-xl ps-2" key={res?.id}>{res?.title}</li>
                </>
            )
        })}
        </ul>
    </div>
    }

    </div>
  );
};

export default SearchSection;
