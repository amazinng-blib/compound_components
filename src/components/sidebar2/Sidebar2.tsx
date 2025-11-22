import React from 'react';
import cn from 'classnames';
import { Slot } from '@radix-ui/react-slot';

interface RootProps extends React.ComponentPropsWithoutRef<'div'> {}

const SidebarRoot = React.forwardRef<HTMLDivElement, RootProps>(
  (props, forwardedRef) => {
    const { className, ...restProps } = props;
    return (
      <div
        ref={forwardedRef}
        className={cn(className, 'kb-root-container')}
        {...restProps}
      />
    );
  }
);

SidebarRoot.displayName = 'Sidebar.Root';

interface ContentProps extends React.ComponentPropsWithoutRef<'div'> {}

const SidebarContent = React.forwardRef<HTMLDivElement, ContentProps>(
  (props, forwardedRef) => {
    const { className, children, ...contentProps } = props;
    return (
      <div
        {...contentProps}
        className={cn(className, 'kb-content')}
        ref={forwardedRef}
      >
        {children}
      </div>
    );
  }
);
SidebarContent.displayName = 'Sidebar.Content';

interface HeaderProps extends React.ComponentPropsWithoutRef<'header'> {}

const SidebarHeader = React.forwardRef<HTMLDivElement, HeaderProps>(
  (props, forwardedRef) => {
    const { className, ...headerProps } = props;
    return (
      <header
        className={cn(className, 'kb-header-container')}
        ref={forwardedRef}
        {...headerProps}
      />
    );
  }
);
SidebarHeader.displayName = 'Sidebar.Header';

interface Linksprops extends React.ComponentPropsWithoutRef<'a'> {
  isActive?: boolean;
}

const SidebarLink = React.forwardRef<HTMLAnchorElement, Linksprops>(
  (props, forwardRef) => {
    const { className, children, isActive, ...linksProps } = props;
    const Component = isActive ? Slot : 'a';
    return (
      <Component ref={forwardRef} {...linksProps} className="kb-sidebar-link">
        <a
          className={cn(className, {
            'kb-sidebar-link-active': isActive,
          })}
        >
          {children}
        </a>
      </Component>
    );
  }
);

SidebarLink.displayName = 'Sidebar.Link';

interface BadgeProps extends React.ComponentPropsWithoutRef<'span'> {}

const SidebarBadge = React.forwardRef<HTMLDivElement, BadgeProps>(
  (props, forwardedRef) => {
    const { className, children, ...badgeProps } = props;
    return (
      <div
        className={cn(className, 'kb-badge-container')}
        ref={forwardedRef}
        {...badgeProps}
      >
        <span>{children}</span>
      </div>
    );
  }
);

SidebarBadge.displayName = 'Sidebar.Badge';
const HEADERS = ['h2', 'h3', 'h4', 'h5', 'h6'] as const;

type HeaderTag = (typeof HEADERS)[number];

interface TitleProps extends React.ComponentPropsWithoutRef<HeaderTag> {
  as?: HeaderTag;
}

const SidebarTitle = React.forwardRef<HTMLHeadingElement, TitleProps>(
  (props, forwardedRef) => {
    const { className, children, as, ...titleProps } = props;
    const Component = as || 'h2';
    return (
      <Component
        {...titleProps}
        className={cn(className, 'kb-title')}
        ref={forwardedRef}
      >
        {children}
      </Component>
    );
  }
);

SidebarTitle.displayName = 'Sidebar.Title';

interface DescriptionProps extends React.ComponentPropsWithoutRef<'span'> {}

const SidebarDescription = React.forwardRef<HTMLSpanElement, DescriptionProps>(
  (props, forwardedRef) => {
    const { className, children, ...descriptionProps } = props;
    return (
      <span className={cn(className)} ref={forwardedRef} {...descriptionProps}>
        {children}
      </span>
    );
  }
);

SidebarDescription.displayName = 'Sidebar.Description';

interface FooterProps extends React.ComponentPropsWithoutRef<'div'> {}

const SidebarFooter = React.forwardRef<HTMLDivElement, FooterProps>(
  (props, forwardedRef) => {
    const { className, children, ...footerProps } = props;
    return (
      <div
        className={cn(className, 'kb-footer')}
        ref={forwardedRef}
        {...footerProps}
      >
        {children}
      </div>
    );
  }
);

SidebarFooter.displayName = 'Sidebar.Footer';

export {
  SidebarRoot as Root,
  SidebarContent as Content,
  SidebarHeader as Header,
  SidebarLink as Link,
  SidebarBadge as Badge,
  SidebarTitle as Title,
  SidebarDescription as Description,
  SidebarFooter as Footer,
};
