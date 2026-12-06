import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../services/api.js";
function useFetch(path) {
  const [state, setState] = useState({ data: null, error: "", path: null });
  const latest = useRef(0);
  const load = useCallback(async () => {
    if (!path) return;
    const id = ++latest.current;
    try {
      const data = await api.get(path);
      if (id === latest.current) setState({ data, error: "", path });
    } catch (err) {
      if (id === latest.current) setState({ data: null, error: err.message, path });
    }
  }, [path]);
  useEffect(() => {
    load();
  }, [load]);
  const ready = state.path === path;
  return {
    data: ready ? state.data : null,
    error: ready ? state.error : "",
    reload: load
  };
}
export {
  useFetch as default
};
