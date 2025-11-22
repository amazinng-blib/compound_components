import React from 'react';
import cn from 'classnames';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, forwardedRef) => {
    const { className, children, ...restProps } = props;

    return (
      <button
        {...restProps}
        ref={forwardedRef}
        className={cn('kb-button', className)}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export { Button };
