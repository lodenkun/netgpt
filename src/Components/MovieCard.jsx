import React from "react";
import { imageURL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addSelectedMovie } from "../store/movieSlice";

const MovieCard = ({ imgPath, selectedMovie }) => {
  const dispatch = useDispatch();
  const handleMovieCard = () => {
    dispatch(addSelectedMovie(selectedMovie));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    // <div className='mainMovieCard flex cursor-pointer'>
    <img
      onClick={handleMovieCard}
      src={imageURL + imgPath}
      className="w-52 cursor-pointer"
      alt=""
    />
    // </div>
  );
};

export default MovieCard;
