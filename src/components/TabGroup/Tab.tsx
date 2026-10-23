import type { ComponentProps, ReactNode } from 'react';
import { Icon, type TablerIcon } from '../../icons/Icon';
import { useTabGroup } from './TabGroup';
import './Tab.css';

export interface TabProps extends Omit<ComponentProps<'button'>, 'children'> {
  children: ReactNode;
  /** Иконка из src/icons. */
  icon?: TablerIcon;
  /** Число в счётчике. Undefined — без счётчика. */
  counter?: number;
  /** Вкладка выбрана. */
  selected?: boolean;
  /** Показывает спиннер, клики отключены. */
  loading?: boolean;
  /** Вид обычный, клики и hover отключены (без изменения opacity). */
  readonly?: boolean;
}

export function Tab({
  children,
  icon,
  counter,
  selected = false,
  loading = false,
  readonly: readonlyProp = false,
  disabled = false,
  type = 'button',
  className,
  onClick,
  ...rest
}: TabProps) {
  const { direction } = useTabGroup();

  const classes = [
    'ds-tab',
    selected && 'ds-tab--selected',
    loading && 'is-loading',
    readonlyProp && 'is-readonly',
    direction === 'vertical' && 'ds-tab--vertical',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...rest}
      type={type}
      role="tab"
      aria-selected={selected}
      className={classes}
      disabled={disabled}
      aria-busy={loading || undefined}
      onClick={loading || readonlyProp ? undefined : onClick}
    >
      {loading && <span className="ds-tab__spinner" aria-hidden="true" />}
      {icon && (
        <span className="ds-tab__icon">
          <Icon icon={icon} size="m" color="component" />
        </span>
      )}
      <span className="ds-tab__label">{children}</span>
      {counter !== undefined && (
        <span className="ds-tab__counter" aria-hidden="true">
          {counter}
        </span>
      )}
    </button>
  );
}
