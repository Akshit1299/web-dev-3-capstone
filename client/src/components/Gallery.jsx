import { useState } from 'react';
import SmartImage from './SmartImage.jsx';
import { PLACEHOLDER } from '../services/format.js';

export default function Gallery({ images, alt }) {
  const list = images?.length ? images : [PLACEHOLDER];
  const [index, setIndex] = useState(0);

  return (
    <div className="mb-3">
      <SmartImage className="detail-image" src={list[index] || list[0]} alt={alt} />
      {list.length > 1 && (
        <div className="d-flex gap-2 mt-2 flex-wrap">
          {list.map((src, i) => (
            <SmartImage key={src + i} src={src} alt={`${alt} ${i + 1}`} className={`thumb ${i === index ? 'selected' : ''}`} onClick={() => setIndex(i)} />
          ))}
        </div>
      )}
    </div>
  );
}
