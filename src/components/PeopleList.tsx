
import { useCallback, useRef } from "react";
import { usePeople } from "../hooks/usePeople";
import { Link } from "react-router-dom";

export const PeopleList = () => {
  const { people, loading, loadMore } = usePeople();
  const observer = useRef<IntersectionObserver | null>(null);

  const lastRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, loadMore]
  );

  return (
    <div className="max-w-6xl mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-10 text-yellow-400">
        Star Wars Characters
      </h1>


      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
        {people.map((p, i) => {
          const isLast = i === people.length - 1;
          return (
            <div
              ref={isLast ? lastRef : undefined}
              key={p.id}
              className="w-full max-w-xs"
            >
              <Link
                to={`/people/${p.id}`}
                className="block bg-gray-900 rounded-xl p-6 transition-transform transform hover:-translate-y-2 hover:shadow-xl hover:bg-gray-800 text-xl font-semibold text-yellow-300 hover:text-yellow-400"
              >
                {p.name}
              </Link>
            </div>
          );
        })}
      </div>

      {loading && <p className="mt-8 text-gray-400 text-lg">Loading...</p>}
    </div>
  );
};
