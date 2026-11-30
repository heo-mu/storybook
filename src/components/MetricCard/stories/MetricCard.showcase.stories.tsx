import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { MetricCard } from '../MetricCard';
import { MetricTrend } from '../../MetricTrend';
import { LightningIcon } from '../../../icons';

// Visual verification (not in the MCP manifest). Elements carry data-figma names checked by
// `node scripts/verify-figma.mjs metric-card`.
const meta = {
  title: "Components/MetricCard/Gallery",
  id: 'components-metriccard-showcase',
  tags: ['!manifest'],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** 지원하는 구성과 상태를 비교합니다. */
export const Figma: Story = {
  name: "Variants",
  render: () => (
    <MetricCard
      data-figma="metric-card"
      style={{ width: 386 }}
      title="누적 전력 사용량"
      icon={<LightningIcon />}
      value="1,248"
      unit="kWh"
      trend={
        <MetricTrend direction="down" tone="positive">
          4.8%p
        </MetricTrend>
      }
      comparison="이전 7일 대비"
    />
  ),
  // Figma metric-card 697:4487 (2026-11-30): padding 16, header 20 tall (20px icon, title 6 after it), header → body 8,
  // body = Value / Comparison container 1882:9687 (no padding, value row → comparison row 4, 64 tall), hug height 124.
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector<HTMLElement>('[data-figma="metric-card"]')!;
    const at = (selector: string) => card.querySelector(selector)!.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    const header = at('.ds-metric-card__header');
    const icon = at('.ds-metric-card__icon');
    const title = at('.ds-metric-card__title');
    const body = at('.ds-metric-card__body');
    const valueRow = at('.ds-metric-card__value-row');
    const comparison = at('.ds-metric-card__comparison');
    const px = (value: number, expected: number) => expect(Math.round(value * 100) / 100).toBe(expected);
    await px(c.width, 386);
    await px(c.height, 124);
    await px(header.top - c.top, 16);
    await px(header.left - c.left, 16);
    await px(c.right - header.right, 16);
    await px(c.bottom - body.bottom, 16);
    await px(header.height, 20);
    await px(icon.width, 20);
    await px(title.left - icon.right, 6);
    await px(body.top - header.bottom, 8);
    await px(comparison.top - valueRow.bottom, 4);
    await px(body.height, 64);
    await expect(card.style.height).toBe('');
  },
};

/** A group named by its title heading. */
export const Accessibility: Story = {
  name: "Accessibility",
  render: () => <MetricCard title="누적 전력 사용량" value="1,248" unit="kWh" headingLevel={2} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2, name: '누적 전력 사용량' })).toBeInTheDocument();
    await expect(canvas.getByRole('group', { name: '누적 전력 사용량' })).toHaveTextContent('1,248kWh');
  },
};
