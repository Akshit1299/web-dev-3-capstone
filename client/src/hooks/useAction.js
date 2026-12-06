import { useState } from 'react';
import { useToast } from '../context/ToastContext.jsx';

export default function useAction() {
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const run = async (task, message) => {
    setBusy(true);
    try {
      await task();
      if (message) toast.success(message);
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { busy, run };
}
