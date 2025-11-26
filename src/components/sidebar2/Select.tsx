// import React, { createContext, useContext, useState } from 'react';
// import cn from 'classnames';
// import { Slot } from '@radix-ui/react-slot';

// // UTILITIES (similar structure to your Alert component)
// export interface SlottableComponentProp {
//   asChild?: boolean;
// }

// export function getVariableClassNamesForProp<T>(
//   propName: string,
//   value?: T,
//   defaultValue?: T
// ): { className: string } {
//   const finalValue = value ?? defaultValue;
//   const className = `kb-${propName}-${finalValue}`;
//   return { className };
// }

// type SelectContextType = {
//   open: boolean;
//   value: string | null;
//   toggle: () => void;
//   select: (val: string) => void;
// };

// export const SelectContext = createContext<SelectContextType | null>(null);

// export const useSelectContext = () => {
//   const ctx = useContext(SelectContext);
//   if (!ctx)
//     throw new Error('Select compound components must be inside <Select.Root>');
//   return ctx;
// };

// export interface SelectProps
//   extends React.ComponentPropsWithRef<'div'>,
//     SlottableComponentProp {
//   size?: 'sm' | 'md' | 'lg';
//   defaultValue?: string;
// }

// const SelectRoot = React.forwardRef<HTMLDivElement, SelectProps>(
//   (props, forwardedRef) => {
//     const { asChild, className, size = 'md', defaultValue, ...rest } = props;

//     const [open, setOpen] = useState(false);
//     const [value, setValue] = useState<string | null>(defaultValue || null);

//     const toggle = () => setOpen((prev) => !prev);
//     const select = (val: string) => {
//       setValue(val);
//       setOpen(false); // close on selection
//     };

//     const Component = asChild ? Slot : 'div';

//     const { className: selectSizeClassName } = getVariableClassNamesForProp(
//       'size',
//       size,
//       'md'
//     );
//     return (
//       <SelectContext.Provider value={{ open, value, toggle, select }}>
//         <Component
//           ref={forwardedRef}
//           className={cn(className, selectSizeClassName)}
//           {...rest}
//         />
//       </SelectContext.Provider>
//     );
//   }
// );

// SelectRoot.displayName = 'Select.Root';

// // SELECT TRIGGER --------------------------------------------------

// interface SelectTriggerProps extends React.ComponentPropsWithoutRef<'button'> {}

// const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
//   (props, forwardedRef) => {
//     const { className, children, ...rest } = props;
//     return (
//       <button
//         {...rest}
//         className={cn('kb-select-trigger', className)}
//         ref={forwardedRef}
//       >
//         {children}
//       </button>
//     );
//   }
// );

// SelectTrigger.displayName = 'Select.Trigger';

// // SELECT CONTENT --------------------------------------------------

// interface SelectContentProps extends React.ComponentPropsWithRef<'ul'> {}

// const SelectContent = React.forwardRef<HTMLUListElement, SelectContentProps>(
//   (props, forwardedRef) => {
//     const { className, children, ...rest } = props;
//     return (
//       <ul
//         {...rest}
//         className={cn('kb-select-content', className)}
//         ref={forwardedRef}
//       >
//         {children}
//       </ul>
//     );
//   }
// );

// SelectContent.displayName = 'Select.Content';

// // SELECT ITEM --------------------------------------------------

// interface SelectItemProps extends React.ComponentPropsWithRef<'li'> {
//   value: string;
// }

// const SelectItem = React.forwardRef<HTMLLIElement, SelectItemProps>(
//   (props, forwardedRef) => {
//     const { className, value, children, ...rest } = props;
//     return (
//       <li
//         {...rest}
//         data-value={value}
//         className={cn('kb-select-item', className)}
//         ref={forwardedRef}
//       >
//         {children}
//       </li>
//     );
//   }
// );

// SelectItem.displayName = 'Select.Item';

// // EXPORT COMPOUND COMPONENT -------------------------------------
// export const Select = {
//   Root: SelectRoot,
//   Trigger: SelectTrigger,
//   Content: SelectContent,
//   Item: SelectItem,
// };

import React, { useState, useContext, createContext } from 'react';
import cn from 'classnames';
import { Slot } from '@radix-ui/react-slot';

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

// ----------------- CONTEXT -----------------
type SelectContextType = {
  open: boolean;
  value: string | null;
  toggle: () => void;
  select: (val: string) => void;
};

const SelectContext = createContext<SelectContextType | null>(null);
const useSelectContext = () => {
  const ctx = useContext(SelectContext);
  if (!ctx)
    throw new Error('Select compound components must be inside <Select.Root>');
  return ctx;
};

// ----------------- ROOT -----------------
export interface SelectProps
  extends React.ComponentPropsWithRef<'div'>,
    SlottableComponentProp {
  size?: 'sm' | 'md' | 'lg';
  defaultValue?: string;
}

export const SelectRoot = React.forwardRef<HTMLDivElement, SelectProps>(
  (props, forwardedRef) => {
    const { asChild, className, size = 'md', defaultValue, ...rest } = props;

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState<string | null>(defaultValue || null);

    const toggle = () => setOpen((prev) => !prev);
    const select = (val: string) => {
      setValue(val);
      setOpen(false);
    };

    const Component = asChild ? Slot : 'div';

    const { className: selectSizeClassName } = getVariableClassNamesForProp(
      'size',
      size,
      'md'
    );

    return (
      <SelectContext.Provider value={{ open, value, toggle, select }}>
        <Component
          ref={forwardedRef}
          className={cn(className, selectSizeClassName)}
          {...rest}
        />
      </SelectContext.Provider>
    );
  }
);

SelectRoot.displayName = 'Select.Root';

// -----------------------Content-----------------------

export const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...rest }, forwardedRef) => {
  const { open } = useSelectContext();

  if (!open) return null;

  return (
    <div
      ref={forwardedRef}
      className={cn(
        'kb-select-content absolute left-0 right-0 mt-1 border bg-white rounded-md shadow-md z-20',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

SelectContent.displayName = 'Select.Content';

// ----------------- TRIGGER -----------------
export const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<'button'>
>((props, forwardedRef) => {
  const { className, children, ...rest } = props;
  const { toggle, value } = useSelectContext();

  return (
    <button
      ref={forwardedRef}
      onClick={toggle}
      className={cn('kb-select-trigger', className)}
      {...rest}
    >
      {value || children || 'Select an option'}
      <span className="ml-2">▾</span>
    </button>
  );
});

SelectTrigger.displayName = 'Select.Trigger';

// ----------------- LIST -----------------
export const SelectList = React.forwardRef<
  HTMLUListElement,
  React.ComponentPropsWithoutRef<'ul'>
>((props, forwardedRef) => {
  const { className, children, ...rest } = props;
  const { open } = useSelectContext();

  if (!open) return null;

  return (
    <ul
      ref={forwardedRef}
      className={cn('kb-select-list', className)}
      {...rest}
    >
      {children}
    </ul>
  );
});

SelectList.displayName = 'Select.List';

// ----------------- OPTION -----------------
export interface SelectOptionProps
  extends React.ComponentPropsWithoutRef<'li'> {
  value: string;
}

export const SelectOption = React.forwardRef<HTMLLIElement, SelectOptionProps>(
  (props, forwardedRef) => {
    const { value, children, className, ...rest } = props;
    const { select } = useSelectContext();

    return (
      <li
        ref={forwardedRef}
        onClick={() => select(value)}
        className={cn('kb-select-option', className)}
        {...rest}
      >
        {children}
      </li>
    );
  }
);

SelectOption.displayName = 'Select.Option';

// ----------------- EXPORT -----------------
export const Select = {
  Root: SelectRoot,
  Content: SelectContent,
  Trigger: SelectTrigger,
  List: SelectList,
  Option: SelectOption,
};
