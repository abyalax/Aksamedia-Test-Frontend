import { useLocation, useNavigate } from "react-router-dom"
import { parse, stringify } from "qs";

export function useQueryParams<T extends object>() {
  const { search } = useLocation();
  const navigate = useNavigate();

  const params = parse(search, { ignoreQueryPrefix: true }) as T;

  const setParams = (newParams: Partial<T>) => {
    const updated = { ...params, ...newParams };
    const cleaned = Object.fromEntries(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      Object.entries(updated).filter(([_, v]) => v !== undefined && v !== null)
    );
    navigate(`?${stringify(cleaned)}`, { replace: true });
  };

  return [params, setParams] as const;
}
