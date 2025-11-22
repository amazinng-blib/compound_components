import * as Sidebar from './Sidebar2';

import { Input } from '../input/Input';
import { useState } from 'react';
import type { IconType } from 'react-icons';
import { Progressbar } from '../progressbar/Progressbar';
import { Button } from '../button/Button';

import {
  BookStackIconSVG,
  ChatLineIconSVG,
  ChevronDownSVG,
  CollapsibleSVG,
  HomeIconSVG,
  InfoCircleSVG,
  InsightIconSVG,
  OptimiseIconSVG,
  SendIconSVG,
  SettingsIconSVG,
  UserGroupIconSVG,
} from '../../assets/Icons';

export interface LinkItem {
  label: string;

  icon: IconType;

  unreadChatMsg: number;
  iconColor: string;
}

export interface LinkGroup {
  group: 'main' | 'products' | string;

  links: LinkItem[];
}
const sidebar_links: LinkGroup[] = [
  {
    group: 'main',
    links: [
      {
        label: 'Get started',
        icon: BookStackIconSVG,
        unreadChatMsg: 0,
        iconColor: 'gray',
      },
      {
        label: 'Dashboard',
        icon: HomeIconSVG,
        unreadChatMsg: 0,
        iconColor: 'gray',
      },
      {
        label: 'Chat',
        icon: ChatLineIconSVG,
        unreadChatMsg: 3,
        iconColor: 'gray',
      },
    ],
  },
  {
    group: 'products',
    links: [
      {
        label: 'Engage',
        icon: UserGroupIconSVG,
        unreadChatMsg: 0,
        iconColor: '#69c05e',
      },
      {
        label: 'Send',
        icon: SendIconSVG,
        unreadChatMsg: 0,
        iconColor: '#ef4444',
      },
      {
        label: 'Optimise',
        icon: OptimiseIconSVG,
        unreadChatMsg: 0,
        iconColor: '#fa8a00',
      },
      {
        label: 'Insight',
        icon: InsightIconSVG,
        unreadChatMsg: 0,
        iconColor: '#a855f7',
      },
    ],
  },
];

export default function SidebarView() {
  const [activeIndex, setActiveIndex] = useState(0);

  const renderLinks = (linkGroup: LinkItem[], startIndex: number) => {
    return linkGroup.map((link, relativeIndex) => {
      const globalIndex = startIndex + relativeIndex;
      return (
        <Sidebar.Link
          key={`${link.label}-${globalIndex}`}
          isActive={globalIndex === activeIndex}
          onClick={() => setActiveIndex(globalIndex)}
          href={`#${link.label.toLowerCase().replace(/\s/g, '-')}`}
          className="kb-sidebar-link-inner-container"
        >
          <p className="kb-link-group">
            {link.icon && (
              <link.icon
                size={16}
                fill={link.iconColor}
                style={{ marginRight: 8 }}
              />
            )}
            {link.label}
          </p>
          {link?.unreadChatMsg > 0 && (
            <Sidebar.Badge>{link?.unreadChatMsg}</Sidebar.Badge>
          )}
        </Sidebar.Link>
      );
    });
  };

  return (
    <Sidebar.Root>
      <Sidebar.Content className="kb-content-container">
        <Sidebar.Header>
          <div className="kb-header-outer-container">
            <div className="kb-header-name-icon-container">
              <div className="kb-header-badge">
                <span>Z</span>
              </div>
              <div>
                <Sidebar.Title>Zibaletter</Sidebar.Title>
                <ChevronDownSVG />
              </div>
            </div>
            <CollapsibleSVG />
          </div>
          <Input placeholder="Search..." />
        </Sidebar.Header>

        <Sidebar.Content>
          {renderLinks(sidebar_links[0].links, 0)}

          <Sidebar.Title as="h4" className="kb-product-links-title">
            PRODUCTS
          </Sidebar.Title>

          {renderLinks(sidebar_links[1].links, sidebar_links[0].links.length)}
        </Sidebar.Content>
      </Sidebar.Content>
      <Sidebar.Footer className="kb-sidebar-footer">
        <div className="kb-credit-container">
          <div className="kb-email-credit">
            <Sidebar.Description className="kb-email-credit">
              Email credit
            </Sidebar.Description>
            <InfoCircleSVG />
          </div>

          <div className="kb-remaining-credit">
            <span className="kb-remaining-credit">6178</span>
            <span className="kb-credit-left">/6178 left</span>
          </div>
        </div>
        <Progressbar value={80} className="kb-sidebar-progres" />
        <Sidebar.Description className="kb-free-credit">
          6,178 free credits/Month
        </Sidebar.Description>
        <div className="kb-button-container">
          <Button>Buy credit</Button>
        </div>
        <div className="kb-broken-line" />
        <div className="kb-feedback-doc-icon-container">
          <div className="kb-feedback-docs-container">
            <a href="#feedback" className="kb-feedback">
              Give Feedback
            </a>
            <p className="kb-dot" />
            <a href="#Doc" className="kb-doc">
              Doc
            </a>
          </div>
          <SettingsIconSVG />
        </div>
      </Sidebar.Footer>
    </Sidebar.Root>
  );
}
