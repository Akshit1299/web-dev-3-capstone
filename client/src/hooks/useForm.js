import { useState } from 'react';

export default function useForm(initial) {
  const [values, setValues] = useState(initial);
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => {
      const { value } = e.target;
      setValues((current) => ({ ...current, [name]: value }));
    },
  });
  return { values, setValues, bind };
}
