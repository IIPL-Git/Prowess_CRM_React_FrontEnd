import React from 'react';
// eslint-disable-next-line no-unused-vars
import S from '../Style/SourceConnect.module.css';

// PLACEHOLDER: the original SourceConnect.jsx was not in the files sent.
// Replace this whole file with the original. Its CSS module is already in src/Style.
export default function SourceConnect({ onClose }) {
  return (
    <div className={S.s1}>
      <div className={S.s2} onClick={onClose} />
      <div className={S.s3} style={{ padding: 24 }}>
        <p>SourceConnect.jsx is a placeholder. Replace it with the original file.</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
