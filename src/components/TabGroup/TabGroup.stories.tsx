import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconPencil, IconCashBanknoteOff } from '../../icons';
import { Tab } from './Tab';
import { TabGroup, type TabGroupSize, type TabGroupDirection, type TabGroupVariant } from './TabGroup';

const sizes: TabGroupSize[] = ['sm', 'm', 'lg'];
const directions: TabGroupDirection[] = ['horizontal', 'vertical'];
const variants: TabGroupVariant[] = ['underline', 'box'];

const meta = {
  title: 'Навигация/TabGroup',
  component: TabGroup,
  args: {
    variant: 'underline',
    size: 'm',
    direction: 'horizontal',
    aria: 'group',
    children: undefined,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    size: { control: 'inline-radio', options: sizes },
    direction: { control: 'inline-radio', options: directions },
    aria: { control: 'inline-radio', options: ['group', 'nav'] },
  },
} satisfies Meta<typeof TabGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Управление через Controls. */
export const Playground: Story = {
  render: (args) => {
    const [selected, setSelected] = useState(0);
    return (
      <TabGroup {...args}>
        {['Первая', 'Вторая', 'Третья', 'Четвёртая'].map((label, i) => (
          <Tab key={label} selected={selected === i} onClick={() => setSelected(i)}>
            {label}
          </Tab>
        ))}
      </TabGroup>
    );
  },
};

/** Все состояния одной вкладки рядом: default, hover, active, focus, selected, disabled, loading. */
export const States: Story = {
  render: () => {
    const states: { name: string; props: Record<string, unknown> }[] = [
      { name: 'default', props: {} },
      { name: 'hover', props: { className: 'is-hover' } },
      { name: 'active', props: { className: 'is-active' } },
      { name: 'focus', props: { className: 'is-focus' } },
      { name: 'selected', props: { selected: true } },
      { name: 'disabled', props: { disabled: true } },
      { name: 'loading', props: { loading: true } },
    ];
    return (
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        {states.map(({ name, props }) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <TabGroup>
              <Tab counter={3} {...props}>
                Вкладка
              </Tab>
            </TabGroup>
            <span style={{ fontSize: 12, opacity: 0.6 }}>{name}</span>
          </div>
        ))}
      </div>
    );
  },
};

/** Варианты с иконкой и счётчиком. */
export const Composition: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Только текст</p>
        <TabGroup>
          <Tab selected>Активные</Tab>
          <Tab>Архив</Tab>
          <Tab>Удалённые</Tab>
        </TabGroup>
      </div>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Текст + счётчик</p>
        <TabGroup>
          <Tab selected counter={12}>Активные</Tab>
          <Tab counter={0}>Архив</Tab>
          <Tab>Удалённые</Tab>
        </TabGroup>
      </div>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Иконка + текст</p>
        <TabGroup>
          <Tab selected icon={IconPencil}>Активные</Tab>
          <Tab icon={IconCashBanknoteOff}>Финансы</Tab>
          <Tab icon={IconPencil}>Черновики</Tab>
        </TabGroup>
      </div>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Иконка + текст + счётчик</p>
        <TabGroup>
          <Tab selected icon={IconPencil} counter={5}>Активные</Tab>
          <Tab icon={IconCashBanknoteOff} counter={128}>Финансы</Tab>
          <Tab icon={IconPencil} disabled>Черновики</Tab>
        </TabGroup>
      </div>
    </div>
  ),
};

/** Все три размера. */
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {sizes.map((size) => (
        <div key={size}>
          <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>{size}</p>
          <TabGroup size={size}>
            <Tab selected counter={3}>Активные</Tab>
            <Tab counter={17}>Архив</Tab>
            <Tab disabled>Удалённые</Tab>
          </TabGroup>
        </div>
      ))}
    </div>
  ),
};

/** Вертикальное направление. */
export const Vertical: Story = {
  render: () => {
    const [selected, setSelected] = useState(0);
    return (
      <div style={{ display: 'flex', gap: 48 }}>
        {sizes.map((size) => (
          <div key={size}>
            <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>{size}</p>
            <TabGroup direction="vertical" size={size}>
              {['Первая', 'Вторая', 'Третья'].map((label, i) => (
                <Tab key={label} selected={selected === i} onClick={() => setSelected(i)}>
                  {label}
                </Tab>
              ))}
            </TabGroup>
          </div>
        ))}
      </div>
    );
  },
};

/** Box: все состояния одного элемента рядом. */
export const BoxStates: Story = {
  name: 'Box / States',
  render: () => {
    const states: { name: string; props: Record<string, unknown> }[] = [
      { name: 'default', props: {} },
      { name: 'hover', props: { className: 'is-hover' } },
      { name: 'active', props: { className: 'is-active' } },
      { name: 'focus', props: { className: 'is-focus' } },
      { name: 'selected', props: { selected: true } },
      { name: 'disabled', props: { disabled: true } },
      { name: 'loading', props: { loading: true } },
    ];
    return (
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        {states.map(({ name, props }) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <TabGroup variant="box">
              <Tab counter={3} {...props}>Вкладка</Tab>
            </TabGroup>
            <span style={{ fontSize: 12, opacity: 0.6 }}>{name}</span>
          </div>
        ))}
      </div>
    );
  },
};

/** Box: все три размера. */
export const BoxSizes: Story = {
  name: 'Box / Sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {sizes.map((size) => (
        <div key={size}>
          <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>{size}</p>
          <TabGroup variant="box" size={size}>
            <Tab selected counter={3}>Активные</Tab>
            <Tab counter={17}>Архив</Tab>
            <Tab>Удалённые</Tab>
            <Tab disabled>Заблокировано</Tab>
          </TabGroup>
        </div>
      ))}
    </div>
  ),
};

/** Box: состав — с иконкой и счётчиком. */
export const BoxComposition: Story = {
  name: 'Box / Composition',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Только текст</p>
        <TabGroup variant="box">
          <Tab selected>День</Tab>
          <Tab>Неделя</Tab>
          <Tab>Месяц</Tab>
        </TabGroup>
      </div>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Текст + счётчик</p>
        <TabGroup variant="box">
          <Tab selected counter={12}>Активные</Tab>
          <Tab counter={0}>Архив</Tab>
          <Tab counter={5}>Черновики</Tab>
        </TabGroup>
      </div>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Иконка + текст</p>
        <TabGroup variant="box">
          <Tab selected icon={IconPencil}>Редактировать</Tab>
          <Tab icon={IconCashBanknoteOff}>Финансы</Tab>
        </TabGroup>
      </div>
      <div>
        <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Иконка + текст + счётчик</p>
        <TabGroup variant="box">
          <Tab selected icon={IconPencil} counter={5}>Активные</Tab>
          <Tab icon={IconCashBanknoteOff} counter={128}>Финансы</Tab>
          <Tab icon={IconPencil} disabled>Черновики</Tab>
        </TabGroup>
      </div>
    </div>
  ),
};

/** Box: вертикальное направление. */
export const BoxVertical: Story = {
  name: 'Box / Vertical',
  render: () => {
    const [selected, setSelected] = useState(0);
    return (
      <div style={{ display: 'flex', gap: 48 }}>
        {sizes.map((size) => (
          <div key={size}>
            <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>{size}</p>
            <TabGroup variant="box" direction="vertical" size={size}>
              {['Первая', 'Вторая', 'Третья'].map((label, i) => (
                <Tab key={label} selected={selected === i} onClick={() => setSelected(i)}>
                  {label}
                </Tab>
              ))}
            </TabGroup>
          </div>
        ))}
      </div>
    );
  },
};

/** Box: интерактивная группа. */
export const BoxInteractive: Story = {
  name: 'Box / Interactive',
  render: () => {
    const tabs = [
      { label: 'День' },
      { label: 'Неделя', counter: 5 },
      { label: 'Месяц', counter: 18 },
      { label: 'Квартал' },
    ];
    const [selected, setSelected] = useState(0);
    return (
      <TabGroup variant="box">
        {tabs.map(({ label, counter }, i) => (
          <Tab
            key={label}
            selected={selected === i}
            counter={counter}
            onClick={() => setSelected(i)}
          >
            {label}
          </Tab>
        ))}
      </TabGroup>
    );
  },
};

/** Интерактивная группа: клик переключает активную вкладку. */
export const Interactive: Story = {
  render: () => {
    const tabs = [
      { label: 'Все заявки', counter: 42 },
      { label: 'Активные', counter: 18 },
      { label: 'На проверке', counter: 7 },
      { label: 'Завершённые', counter: 17 },
      { label: 'Удалённые' },
    ];
    const [selected, setSelected] = useState(0);
    return (
      <TabGroup>
        {tabs.map(({ label, counter }, i) => (
          <Tab
            key={label}
            selected={selected === i}
            counter={counter}
            onClick={() => setSelected(i)}
          >
            {label}
          </Tab>
        ))}
      </TabGroup>
    );
  },
};
