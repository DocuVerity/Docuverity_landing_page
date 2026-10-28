import React from 'react';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

export const Container: React.FC<ContainerProps> = ({
  as: Component = 'div',
  className = '',
  children,
  ...props
}) => {
  return (
    <Component
      className={`w-[min(1160px,calc(100%-40px))] sm:w-[min(1160px,calc(100%-48px))] mx-auto ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
