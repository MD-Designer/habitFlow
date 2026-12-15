import MoviesCard from "./MoviesCard";

const MoviesList = ({ movies, selectedIds, handleToggle }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MoviesCard
          key={movie.id}
          movie={movie}
          isSelected={selectedIds.includes(movie.id)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
};

export default MoviesList;
