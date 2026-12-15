import { useEffect, useRef, useState } from "react";
import { movies } from "../data/moviesData";
import MoviesList from "../components/MoviesList"

const Movies = () => {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Genres");
  const [selectedIds, setSelectedIds] = useState([]);
  const inputRef = useRef(null);

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre = genre === "Genres" || movie.genre === genre;
    return matchesSearch && matchesGenre;
  });

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const genres = ["Genres", ...new Set(movies.map((movie) => movie.genre))];

  const toggleMovie = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedMovies = movies.filter((movie) =>
    selectedIds.includes(movie.id),
  );

  const totalMinutes = selectedMovies.reduce(
    (sum, movie) => sum + movie.minutes,
    0,
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-600 via-black/90 to-red-900 px-4 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-white">Movie Explorer</h1>
          <p className="text-gray-300">Discover your favorite movies</p>
        </header>

        {/* Filters */}
        <section className="flex flex-col gap-4 sm:flex-row">
          <input
            type="search"
            ref={inputRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies..."
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-gray-400 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-400/30"
          />

          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-xl border border-white/20 bg-gray-900 px-4 py-3 text-white outline-none focus:border-rose-400"
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </section>

        {/* Movies */}
        <section>
          <MoviesList
            movies={filteredMovies}
            selectedIds={selectedIds}
            handleToggle={toggleMovie}
          />
          <p className="text-white/80 border border-gray-800 rounded-2xl bg-gray-900 px-4 py-3 mt-4">
            Selected: {selectedMovies.length} | Total: {totalMinutes} min
          </p>
        </section>
      </div>
    </main>
  );
};

export default Movies;
