import type { ReactNode } from 'react';

export default function Tooltip({ id, text, children }: { id: string; text: string; children: ReactNode }) {
  return <span className="tooltip">
    {children}
    <span id={id} role="tooltip" className="tooltip-content">{text}</span>
  </span>;
}
