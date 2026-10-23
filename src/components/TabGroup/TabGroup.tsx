import { createContext, useContext, type ReactNode } from 'react';
import './TabGroup.css';

export type TabGroupSize = 'sm' | 'm' | 'lg';
export type TabGroupDirection = 'horizontal' | 'vertical';
export type TabGroupVariant = 'underline' | 'box';

export interface TabGroupContextValue {
  size: TabGroupSize;
  direction: TabGroupDirection;
  variant: TabGroupVariant;
}

export const TabGroupContext = createContext<TabGroupContextValue>({
  size: 'm',
  direction: 'horizontal',
  variant: 'underline',
});

export function useTabGroup() {
  return useContext(TabGroupContext);
}

export interface TabGroupProps {
  children?: ReactNode;
  variant?: TabGroupVariant;
  size?: TabGroupSize;
  direction?: TabGroupDirection;
  className?: string;
  /** Скринридер называет группу «навигацией» вместо «группы». */
  aria?: 'group' | 'nav';
}

export function TabGroup({
  children,
  variant = 'underline',
  size = 'm',
  direction = 'horizontal',
  aria = 'group',
  className,
}: TabGroupProps) {
  const classes = [
    'ds-tab-group',
    `ds-tab-group--${variant}`,
    `ds-tab-group--${size}`,
    `ds-tab-group--${direction}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <TabGroupContext.Provider value={{ size, direction, variant }}>
      <div
        className={classes}
        role={aria === 'nav' ? 'navigation' : 'tablist'}
        aria-orientation={direction}
      >
        {children}
      </div>
    </TabGroupContext.Provider>
  );
}
