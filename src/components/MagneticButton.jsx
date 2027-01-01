import React from 'react';

export default function MagneticButton({
  children,
  className = '',
  as = 'button',
  strength,
  ...props
}) {
  const Tag = as;
  return (
    <Tag className={className} {...props}>
      {children}
    </Tag>
  );
}
