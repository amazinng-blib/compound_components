import React from 'react';
import cn from 'classnames';
import { Slot } from '@radix-ui/react-slot';

// UTILITIES (similar structure to your Alert component)
export interface SlottableComponentProp {
  asChild?: boolean;
}

export function getVariableClassNamesForProp<T>(
  propName: string,
  value?: T,
  defaultValue?: T
): { className: string } {
  const finalValue = value ?? defaultValue;
  const className = `kb-${propName}-${finalValue}`;
  return { className };
}

export interface SelectProps
  extends React.ComponentPropsWithRef<'div'>,
    SlottableComponentProp {
  size?: 'sm' | 'md' | 'lg';
}

const SelectRoot = React.forwardRef<HTMLDivElement, SelectProps>(
  (props, forwardedRef) => {
    const { asChild = false, className, size = 'md', ...rest } = props;

    const Component = asChild ? Slot : 'div';

    const { className: selectSizeClassName } = getVariableClassNamesForProp(
      'size',
      size,
      'md'
    );
    return (
      <Component
        ref={forwardedRef}
        className={cn(className, selectSizeClassName)}
        {...rest}
      />
    );
  }
);

SelectRoot.displayName = 'Select.Root';

// SELECT TRIGGER --------------------------------------------------

interface SelectTriggerProps extends React.ComponentPropsWithoutRef<'button'> {}

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  (props, forwardedRef) => {
    const { className, children, ...rest } = props;
    return (
      <button
        {...rest}
        className={cn('kb-select-trigger', className)}
        ref={forwardedRef}
      >
        {children}
      </button>
    );
  }
);

SelectTrigger.displayName = 'Select.Trigger';

// SELECT CONTENT --------------------------------------------------

interface SelectContentProps extends React.ComponentPropsWithRef<'ul'> {}

const SelectContent = React.forwardRef<HTMLUListElement, SelectContentProps>(
  (props, forwardedRef) => {
    const { className, children, ...rest } = props;
    return (
      <ul
        {...rest}
        className={cn('kb-select-content', className)}
        ref={forwardedRef}
      >
        {children}
      </ul>
    );
  }
);

SelectContent.displayName = 'Select.Content';

// SELECT ITEM --------------------------------------------------

interface SelectItemProps extends React.ComponentPropsWithRef<'li'> {
  value: string;
}

const SelectItem = React.forwardRef<HTMLLIElement, SelectItemProps>(
  (props, forwardedRef) => {
    const { className, value, children, ...rest } = props;
    return (
      <li
        {...rest}
        data-value={value}
        className={cn('kb-select-item', className)}
        ref={forwardedRef}
      >
        {children}
      </li>
    );
  }
);

SelectItem.displayName = 'Select.Item';

// EXPORT COMPOUND COMPONENT -------------------------------------
export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Content: SelectContent,
  Item: SelectItem,
};
