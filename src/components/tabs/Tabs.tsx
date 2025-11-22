import React, { createContext, useContext, useState } from 'react';
import cn from 'classnames';
import { Slot } from '@radix-ui/react-slot';

interface TabsContextValue {
  activeValue: string;
  setActiveValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabsContext = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error(
      'Tabs compound components must be rendered inside the Tabs.Root component.'
    );
  }
  return context;
};

type TabsRootElement = HTMLDivElement;

export interface TabsRootProps extends React.ComponentPropsWithoutRef<'div'> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

const TabsRoot = React.forwardRef<TabsRootElement, TabsRootProps>(
  (props, forwardedRef) => {
    const {
      defaultValue,
      value,
      onValueChange,
      className,
      children,
      ...rootProps
    } = props;

    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);

    const activeValue = value !== undefined ? value : uncontrolledValue;

    const handleValueChange = (newValue: string) => {
      if (value === undefined) {
        setUncontrolledValue(newValue);
      }
      if (onValueChange) {
        onValueChange(newValue);
      }
    };

    const contextValue: TabsContextValue = {
      activeValue,
      setActiveValue: handleValueChange,
    };

    return (
      <TabsContext.Provider value={contextValue}>
        <div
          {...rootProps}
          className={cn('kb-tabs-root kb-reset', className)}
          ref={forwardedRef}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);

TabsRoot.displayName = 'Tabs.Root';

// --- 3. The Child Component: Tabs.List ---

const TabsList = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>((props, forwardedRef) => {
  const { activeValue } = useTabsContext();
  const { className, ...listProps } = props;

  return (
    <div
      role="tablist"
      {...listProps}
      className={cn('kb-tabs-list ', className)}
      data-active={activeValue}
      ref={forwardedRef}
    />
  );
});

TabsList.displayName = 'Tabs.List';

// --- 4. The Child Component: Tabs.Trigger ---

type TabsTriggerElement = HTMLButtonElement;

export interface TabsTriggerProps
  extends React.ComponentPropsWithoutRef<'button'> {
  /** The unique value associated with this trigger and its content. (Required to connect) */
  value: string;
  // Note: Added asChild here, as it's common on interactive sub-components
  asChild?: boolean;
}

const TabsTrigger = React.forwardRef<TabsTriggerElement, TabsTriggerProps>(
  (props, forwardedRef) => {
    const { activeValue, setActiveValue } = useTabsContext();

    const { value, className, onClick, asChild, ...triggerProps } = props;

    const isActive = activeValue === value;

    const Component = asChild ? Slot : 'button';

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setActiveValue(value);
      if (onClick) {
        onClick(event);
      }
    };

    return (
      <Component
        type="button" // default to button type
        role="tab"
        id={`trigger-${value}`}
        aria-selected={isActive} // ARIA state
        aria-controls={`tabpanel-${value}`} // Accessibility
        tabIndex={isActive ? 0 : -1} // Keyboard navigation
        autoFocus={isActive} // Focus the active tab on load
        onClick={handleClick}
        {...triggerProps}
        className={cn('kb-tabs-trigger', className, {
          'kb-tabs-trigger-active': isActive,
        })}
        ref={forwardedRef}
      />
    );
  }
);

TabsTrigger.displayName = 'Tabs.Trigger';

// --- 5. The Child Component: Tabs.Content ---

type TabsContentElement = HTMLDivElement;

export interface TabsContentProps
  extends React.ComponentPropsWithoutRef<'div'> {
  /** The unique value associated with this content panel. (Required to connect) */
  value: string;
}

const TabsContent = React.forwardRef<TabsContentElement, TabsContentProps>(
  (props, forwardedRef) => {
    const { activeValue } = useTabsContext();

    const { value, className, children, ...contentProps } = props;

    const isVisible = activeValue === value;

    // Use 'hidden' attribute for accessibility instead of just returning null
    // This keeps the element in the DOM for potential keyboard focus
    if (!isVisible) {
      return null;
    }

    return (
      <div
        role="tabpanel"
        id={`tabpanel-${value}`} // Accessibility
        aria-labelledby={`trigger-${value}`} // Accessibility
        tabIndex={0} // Makes content focusable
        // The 'hidden' attribute is a more accessible way to hide content
        // You can remove this check and just use `hidden={!isVisible}` if you
        // don't mind the DOM element being present when hidden.
        {...contentProps}
        className={cn('kb-tabs-content', className)}
        ref={forwardedRef}
      >
        {children}
      </div>
    );
  }
);

TabsContent.displayName = 'Tabs.Content';

// --- 6. Final Export ---

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});
