const MoviesCard = ({ movie, isSelected, onToggle }) => {
  return (
    <div
      onClick={() => onToggle(movie.id)}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-5 transition-all duration-300
        ${
          isSelected
            ? "border-rose-500 bg-rose-500/10 shadow-lg shadow-rose-500/10"
            : "border-white/10 bg-slate-900/80 hover:border-rose-500/50 hover:bg-slate-800"
        }`}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-rose-500/10 blur-3xl transition-all duration-500 group-hover:bg-rose-500/20" />

      {/* Top Section */}
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="mb-3 inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-rose-400">
            Featured Movie
          </span>

          <h2 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-rose-400">
            {movie.title}
          </h2>
        </div>

        <span className="shrink-0 rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300">
          {movie.genre}
        </span>
      </div>

      {/* Divider */}
      <div className="my-5 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

      {/* Bottom Section */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <svg
            className="h-4 w-4 text-rose-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>

          <span>{movie.minutes} min</span>
        </div>

        {/* Custom Checkbox */}
        <div
          role="checkbox"
          aria-checked={isSelected}
          aria-label={`Select ${movie.title}`}
          tabIndex={0}
          onClick={() => onToggle(movie.id)}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              onToggle(movie.id);
            }
          }}
          className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-all duration-300
            ${
              isSelected
                ? "border-rose-500 bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                : "border-white/20 bg-white/5 text-transparent group-hover:border-rose-400"
            }`}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>
      </div>

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-rose-500 to-transparent" />
      )}
    </div>
  );
};

export default MoviesCard;
