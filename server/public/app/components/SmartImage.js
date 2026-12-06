import { jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { PLACEHOLDER } from "../services/format.js";
function SmartImage({ src, alt, ...props }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return jsx("img", { src: failed || !src ? PLACEHOLDER : src, alt, loading: "lazy", onError: () => setFailed(true), ...props });
}
export {
  SmartImage as default
};
