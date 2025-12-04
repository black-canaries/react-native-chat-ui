import { z } from 'zod';

/**
 * Card action handler type
 */
export type CardAction = (data?: unknown) => void | Promise<void>;

/**
 * Button variant styles
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

/**
 * Action button configuration
 */
export interface ActionButton {
  readonly id: string;
  readonly label: string;
  readonly variant?: ButtonVariant;
  readonly icon?: string;
  readonly disabled?: boolean;
  readonly action: CardAction;
}

/**
 * Info/notification card
 */
export interface InfoCard {
  readonly type: 'info';
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly icon?: string;
  readonly iconColor?: string;
  readonly actions?: readonly ActionButton[];
  readonly metadata?: Record<string, unknown>;
}

/**
 * Form field configuration
 */
export interface FormField {
  readonly id: string;
  readonly label: string;
  readonly type: 'text' | 'number' | 'select' | 'checkbox' | 'textarea';
  readonly placeholder?: string;
  readonly required?: boolean;
  readonly options?: readonly { label: string; value: string }[];
  readonly defaultValue?: string | number | boolean;
  readonly validation?: {
    readonly pattern?: string;
    readonly min?: number;
    readonly max?: number;
    readonly message?: string;
  };
}

/**
 * Form card with input fields
 */
export interface FormCard {
  readonly type: 'form';
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly fields: readonly FormField[];
  readonly submitLabel?: string;
  readonly onSubmit: CardAction;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Table column configuration
 */
export interface TableColumn {
  readonly id: string;
  readonly header: string;
  readonly accessor: string;
  readonly sortable?: boolean;
  readonly width?: number | string;
}

/**
 * Table card for structured data
 */
export interface TableCard {
  readonly type: 'table';
  readonly id: string;
  readonly title?: string;
  readonly columns: readonly TableColumn[];
  readonly rows: readonly Record<string, unknown>[];
  readonly sortable?: boolean;
  readonly paginated?: boolean;
  readonly pageSize?: number;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Chart types
 */
export type ChartType = 'bar' | 'line' | 'pie' | 'donut' | 'area';

/**
 * Chart data point
 */
export interface ChartDataPoint {
  readonly label: string;
  readonly value: number;
  readonly color?: string;
}

/**
 * Chart options
 */
export interface ChartOptions {
  readonly showLegend?: boolean;
  readonly showGrid?: boolean;
  readonly showAxis?: boolean;
  readonly animated?: boolean;
  readonly height?: number;
}

/**
 * Chart card for data visualization
 */
export interface ChartCard {
  readonly type: 'chart';
  readonly id: string;
  readonly title?: string;
  readonly chartType: ChartType;
  readonly data: readonly ChartDataPoint[];
  readonly options?: ChartOptions;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Image gallery card
 */
export interface GalleryCard {
  readonly type: 'gallery';
  readonly id: string;
  readonly title?: string;
  readonly images: readonly {
    readonly url: string;
    readonly thumbnailUrl?: string;
    readonly caption?: string;
    readonly width?: number;
    readonly height?: number;
  }[];
  readonly columns?: number;
  readonly metadata?: Record<string, unknown>;
}

/**
 * List item
 */
export interface ListItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly icon?: string;
  readonly action?: CardAction;
  readonly metadata?: Record<string, unknown>;
}

/**
 * List card
 */
export interface ListCard {
  readonly type: 'list';
  readonly id: string;
  readonly title?: string;
  readonly items: readonly ListItem[];
  readonly metadata?: Record<string, unknown>;
}

/**
 * Union type of all rich card types
 */
export type RichCard =
  | InfoCard
  | FormCard
  | TableCard
  | ChartCard
  | GalleryCard
  | ListCard;

// Zod schemas for runtime validation
export const ButtonVariantSchema = z.enum([
  'primary',
  'secondary',
  'outline',
  'ghost',
  'danger',
]);

export const ActionButtonSchema = z.object({
  id: z.string(),
  label: z.string(),
  variant: ButtonVariantSchema.optional(),
  icon: z.string().optional(),
  disabled: z.boolean().optional(),
  action: z.function(),
});

export const InfoCardSchema = z.object({
  type: z.literal('info'),
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  icon: z.string().optional(),
  iconColor: z.string().optional(),
  actions: z.array(ActionButtonSchema).optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const FormFieldSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.enum(['text', 'number', 'select', 'checkbox', 'textarea']),
  placeholder: z.string().optional(),
  required: z.boolean().optional(),
  options: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  defaultValue: z.union([z.string(), z.number(), z.boolean()]).optional(),
  validation: z
    .object({
      pattern: z.string().optional(),
      min: z.number().optional(),
      max: z.number().optional(),
      message: z.string().optional(),
    })
    .optional(),
});

export const FormCardSchema = z.object({
  type: z.literal('form'),
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  fields: z.array(FormFieldSchema),
  submitLabel: z.string().optional(),
  onSubmit: z.function(),
  metadata: z.record(z.unknown()).optional(),
});

export const TableColumnSchema = z.object({
  id: z.string(),
  header: z.string(),
  accessor: z.string(),
  sortable: z.boolean().optional(),
  width: z.union([z.number(), z.string()]).optional(),
});

export const TableCardSchema = z.object({
  type: z.literal('table'),
  id: z.string(),
  title: z.string().optional(),
  columns: z.array(TableColumnSchema),
  rows: z.array(z.record(z.unknown())),
  sortable: z.boolean().optional(),
  paginated: z.boolean().optional(),
  pageSize: z.number().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const ChartTypeSchema = z.enum(['bar', 'line', 'pie', 'donut', 'area']);

export const ChartDataPointSchema = z.object({
  label: z.string(),
  value: z.number(),
  color: z.string().optional(),
});

export const ChartOptionsSchema = z.object({
  showLegend: z.boolean().optional(),
  showGrid: z.boolean().optional(),
  showAxis: z.boolean().optional(),
  animated: z.boolean().optional(),
  height: z.number().optional(),
});

export const ChartCardSchema = z.object({
  type: z.literal('chart'),
  id: z.string(),
  title: z.string().optional(),
  chartType: ChartTypeSchema,
  data: z.array(ChartDataPointSchema),
  options: ChartOptionsSchema.optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const GalleryCardSchema = z.object({
  type: z.literal('gallery'),
  id: z.string(),
  title: z.string().optional(),
  images: z.array(
    z.object({
      url: z.string().url(),
      thumbnailUrl: z.string().url().optional(),
      caption: z.string().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
    })
  ),
  columns: z.number().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const ListItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  icon: z.string().optional(),
  action: z.function().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const ListCardSchema = z.object({
  type: z.literal('list'),
  id: z.string(),
  title: z.string().optional(),
  items: z.array(ListItemSchema),
  metadata: z.record(z.unknown()).optional(),
});

export const RichCardSchema = z.discriminatedUnion('type', [
  InfoCardSchema,
  FormCardSchema,
  TableCardSchema,
  ChartCardSchema,
  GalleryCardSchema,
  ListCardSchema,
]);

// Type guards
export function isInfoCard(card: RichCard): card is InfoCard {
  return card.type === 'info';
}

export function isFormCard(card: RichCard): card is FormCard {
  return card.type === 'form';
}

export function isTableCard(card: RichCard): card is TableCard {
  return card.type === 'table';
}

export function isChartCard(card: RichCard): card is ChartCard {
  return card.type === 'chart';
}

export function isGalleryCard(card: RichCard): card is GalleryCard {
  return card.type === 'gallery';
}

export function isListCard(card: RichCard): card is ListCard {
  return card.type === 'list';
}

export function isRichCard(value: unknown): value is RichCard {
  return RichCardSchema.safeParse(value).success;
}
