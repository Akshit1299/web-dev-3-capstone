import { useSearchParams } from "react-router-dom";
function useFilters(defaults) {
  const [params, setParams] = useSearchParams();
  const filters = {};
  Object.entries(defaults).forEach(([key, value]) => {
    filters[key] = params.get(key) ?? value;
  });
  filters.page = Number(params.get("page")) || 1;
  const setFilter = (changes) => {
    const next = { ...filters, page: 1, ...changes };
    const query = {};
    Object.entries(next).forEach(([key, value]) => {
      if (value !== "" && !(key === "page" && value === 1)) query[key] = value;
    });
    setParams(query, { replace: true });
  };
  return [filters, setFilter];
}
export {
  useFilters as default
};
