import React from 'react';
import { Tabs } from './components/tabs/Tabs';
import SidebarView from './components/sidebar2/Sidebar.view';
import { Select } from './components/sidebar2/Select';

function App() {
  return (
    <>
      {/* <Tabs defaultValue="tab1" className="tab-center">
        <Tabs.List>
          <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
          <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
          <Tabs.Trigger value="tab3">Tab 3</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="tab1">
          <p>This is the content of Tab 1.</p>
        </Tabs.Content>
        <Tabs.Content value="tab2">
          <p>This is the content of Tab 2.</p>
        </Tabs.Content>
        <Tabs.Content value="tab3">
          <p>This is the content of Tab 3.</p>
        </Tabs.Content>
      </Tabs> */}

      {/* <SidebarView /> */}

      <Select.Root>
        <Select.Trigger>Select an option</Select.Trigger>
        <Select.Content>
          <Select.Option value="option1">Option 1</Select.Option>
          <Select.Option value="option2">Option 2</Select.Option>
          <Select.Option value="option3">Option 3</Select.Option>
        </Select.Content>
      </Select.Root>
    </>
  );
}

export default App;
