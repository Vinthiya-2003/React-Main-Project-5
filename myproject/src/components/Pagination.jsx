import React from 'react';

export default function Pagination({ page, total, onChange }) {
  const pages = [];
  for (let i = Math.max(1, page-2); i <= Math.min(total, page+2); i++) pages.push(i);
  return (
    <div className="flex gap-2">
      <button disabled={page<=1} onClick={()=>onChange(page-1)}>Prev</button>
      {pages.map(p => <button key={p} onClick={()=>onChange(p)} className={p===page? 'font-bold':''}>{p}</button>)}
      <button disabled={page>=total} onClick={()=>onChange(page+1)}>Next</button>
    </div>
  );
}
