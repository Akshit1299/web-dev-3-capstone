import { jsx } from "react/jsx-runtime";
import Loader from "./Loader.js";
import ErrorMessage from "./ErrorMessage.js";
function AsyncContent({ request, children }) {
  if (request.data) return children(request.data);
  if (request.error) return jsx(ErrorMessage, { message: request.error, onRetry: request.reload });
  return jsx(Loader, {});
}
export {
  AsyncContent as default
};
