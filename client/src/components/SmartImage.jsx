import { useEffect, useState } from 'react';
import { PLACEHOLDER } from '../services/format.js';

export default function SmartImage({ src, alt, ...props }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  return <img src={failed || !src ? PLACEHOLDER : src} alt={alt} loading="lazy" onError={() => setFailed(true)} {...props} />;
}
