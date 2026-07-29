'use client';

export default function Badge({ children, ...props }) {
  return (
    <span {...props}>
      {children}
    </span>
  );
}
