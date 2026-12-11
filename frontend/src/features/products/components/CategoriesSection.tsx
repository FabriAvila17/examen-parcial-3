import { useEffect, useState } from "react";
import { Spinner } from "../../../components/atoms/Spinner";
import { Pagination } from "../../../components/molecules/Pagination";
import { getCategories } from "../services/categories.service";
import type { CategoriesResponse } from "../types";

const PAGE_SIZE = 10;

export function CategoriesSection() {
  const [page, setPage] = useState(1);
  const [response, setResponse] = useState<CategoriesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignoreResult = false;

    async function loadCategories() {
      try {
        const data = await getCategories(page, PAGE_SIZE);
        if (!ignoreResult) {
          setResponse(data);
        }
      } catch (error) {
        console.log("Error cargando categorías:", error);
        if (!ignoreResult) {
          setHasError(true);
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false);
        }
      }
    }

    void loadCategories();

    return () => {
      ignoreResult = true;
    };
  }, [page]);

  function handlePageChange(nextPage: number) {
    setIsLoading(true);
    setHasError(false);
    setPage(nextPage);
  }

  const categories = response?.categories ?? [];
  const totalPages = response?.totalPages ?? 0;

  return (
    <section aria-labelledby="categories-heading" className="mt-12">
      <h2 id="categories-heading" className="mb-4 text-2xl font-bold tracking-tight">
        Categorías
      </h2>

      {isLoading && <Spinner label="Cargando categorías…" />}

      {!isLoading && hasError && (
        <p role="alert" className="text-red-700">
          No se pudieron cargar las categorías.
        </p>
      )}

      {!isLoading && !hasError && categories.length === 0 && (
        <p role="status">No hay categorías disponibles</p>
      )}

      {!isLoading && !hasError && categories.length > 0 && (
        <>
          <ul className="flex flex-row gap-4 overflow-x-auto pb-3">
            {categories.map((category) => (
              <li
                key={category.id}
                className="min-w-[240px] max-w-[280px] shrink-0 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <h3 className="break-words text-lg font-semibold text-slate-900">
                  {category.name}
                </h3>
                <p className="mt-2 break-words text-sm text-slate-600">
                  {category.description}
                </p>
              </li>
            ))}
          </ul>

          <Pagination
            page={page}
            totalPages={totalPages}
            isLoading={isLoading}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}

