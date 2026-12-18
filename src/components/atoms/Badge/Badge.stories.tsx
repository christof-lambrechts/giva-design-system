import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Badge, type BadgeAppearance, type BadgeSize, type BadgeStatus } from './Badge';

const STATUS: BadgeStatus[] = ['neutral', 'info', 'success', 'warning', 'error', 'brand', 'premium', 'new', 'primary', 'todo'];
const APPEARANCE: BadgeAppearance[] = ['outline', 'soft', 'solid'];
const SIZES: BadgeSize[] = ['xxs', 'xs', 'sm', 'md', 'lg'];
const LABEL: Record<BadgeStatus, string> = {
  neutral: 'Brouillon', info: 'En analyse', success: 'Complété', warning: 'À vérifier', error: 'Refusé',
  brand: 'Giva', premium: 'Premium', new: 'Nouveau', primary: 'Recommandé', todo: 'À compléter'
};

const meta: Meta<typeof Badge> = {
  title: 'Atomes/Badge',
  component: Badge,
  args: { children: 'Complété', status: 'success', appearance: 'soft', size: 'sm', showDot: true },
  argTypes: { status: { control: 'select', options: STATUS }, appearance: { control: 'inline-radio', options: APPEARANCE }, size: { control: 'inline-radio', options: SIZES } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '💬 Atomes / Badge',
          set: '49:260',
          texte: "Statut figé d'un objet, non cliquable. Soft sur fond blanc ou coloré, Outline sur fond gris, Solid pour « À compléter » (`status=\"todo\"`). Figma `Style` s'écrit `appearance` (`style` est réservé par React)."
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Statuts: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Badge" intro="Dix statuts, trois styles, cinq tailles.">
      <EnCours page="💬 Atomes / Badge" set="49:260" />
      <Section title="Statut × style">
        <Grid rows={STATUS.map((s) => [s, APPEARANCE.map((a) => <Badge key={a} status={s} appearance={a}>{LABEL[s]}</Badge>)])} />
      </Section>
      <Section title="Tailles">
        <Grid rows={SIZES.map((z) => [z, <><Badge size={z} status="info">En analyse</Badge><Badge size={z} status="todo" appearance="solid">À compléter</Badge><Badge size={z} status="neutral" showDot={false}>Vous</Badge></>])} />
      </Section>
    </Page>
  )
};
