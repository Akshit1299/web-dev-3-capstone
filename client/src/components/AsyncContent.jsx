import Loader from './Loader.jsx';
import ErrorMessage from './ErrorMessage.jsx';

export default function AsyncContent({ request, children }) {
  if (request.data) return children(request.data);
  if (request.error) return <ErrorMessage message={request.error} onRetry={request.reload} />;
  return <Loader />;
}
