import React from 'react';

// Terminal-style window: three dots, a title, and an optional label on the right.
const Window = ({ title, right, className = '', bodyClassName = '', children }) => (
  <div className={`overflow-hidden rounded-2xl border border-line bg-surface ${className}`}>
    <div className="flex items-center gap-2 border-b border-line bg-surface-2/50 px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
      <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
      <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      <span className="ml-2 truncate font-mono text-xs text-muted">{title}</span>
      {right && <span className="ml-auto shrink-0 font-mono text-xs text-accent">{right}</span>}
    </div>
    <div className={bodyClassName}>{children}</div>
  </div>
);

export default Window;
