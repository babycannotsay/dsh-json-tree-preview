/**
 * Public type declarations for the `dsh-json-tree-preview` feature-plugin API.
 *
 * Plugin authors can type a local script or bundled feature against
 * `DshJsonTreeApi` (installed as `window.DshJsonTree`) and `PluginCore` (the
 * per-viewer object passed to `activate`). This file is standalone and does
 * not require `@types/react`; UI nodes are intentionally `unknown` because
 * the host renders them with its own React instance.
 */

export type ReactNode = unknown;

/** Structural subset of `React` exposed as `core.React`. */
export interface ReactLike {
  createElement: (...args: any[]) => ReactNode;
  [key: string]: any;
}

/** Structural subset of `React.createElement` exposed as `core.h`. */
export type CreateElement = (
  type: unknown,
  props?: Record<string, unknown> | null,
  ...children: unknown[]
) => ReactNode;

export interface LocalizedText {
  en?: string;
  zh?: string;
}

export interface TreeModel {
  nodes: unknown[];
  [key: string]: unknown;
}

export interface SelectionSnapshot {
  tree: TreeModel;
  node: unknown;
  path: string;
  selected: number | null;
  text: string;
}

export interface PluginFeature {
  /** Unique feature id within the owning plugin; defaults to a generated id. */
  id?: string;
  /** Plugin record id (or `'page'` for page-level features). */
  owner?: string;
  title?: string | LocalizedText;
  titleEn?: string;
  description?: string | LocalizedText;
  descriptionEn?: string;
  activate(core: PluginCore): void | (() => void) | { dispose(): void };
}

export interface RenderContext {
  t(key: string): string;
  tree: TreeModel | null;
  text: string | null;
  storageKey: string;
  selected: number | null;
  selectedNode: unknown;
  selectedPath: string;
  core: PluginCore;
  item: RegisteredItem;
  exit?: () => void;
  rowAction?: boolean;
  node?: unknown;
}

export interface RegisteredItem {
  id: string;
  [key: string]: unknown;
}

export interface ToolbarItem extends Record<string, unknown> {
  id: string;
  label?: string;
  title?: string;
  icon?: string | ReactNode | ((...args: unknown[]) => unknown);
  when?: (core: PluginCore, node?: unknown) => boolean;
  onClick?: (core: PluginCore, event: unknown) => void;
  render?: (context: RenderContext) => ReactNode;
}

/** A page registered in the shared result dock below the tree (since kit 0.1.2). */
export interface ResultDockItem extends Record<string, unknown> {
  id?: string;
  title?: string | ((context: RenderContext) => string);
  label?: string;
  order?: number;
  /** Preferred pane while no pane has been explicitly activated. */
  default?: boolean;
  render?: (context: RenderContext) => ReactNode;
}

export interface ResultDockState {
  activeId: string | null;
  collapsed: boolean;
  /** Explicit user height in pixels (96–900), or null for the default height. */
  height: number | null;
}

export interface ResultDockController {
  add(item: ResultDockItem): () => void;
  subscribe(listener: () => void): () => void;
  getState(): ResultDockState;
  /** Activates a pane, expands the dock and marks the choice as explicit. */
  activate(id: string): boolean;
  collapse(): boolean;
  expand(): boolean;
  toggle(): boolean;
  /** Sets a clamped pixel height; null resets to default; NaN returns false. */
  setHeight(value: number | null): boolean;
  reconcile(validIds?: readonly string[]): boolean;
  getEntries(): ResultDockItem[];
}

export interface RowActionItem extends Record<string, unknown> {
  id: string;
  label?: string;
  title?: string;
  icon?: string | ReactNode | ((node: unknown) => unknown);
  when?: (core: PluginCore, node: unknown) => boolean;
  onClick?: (node: unknown, core: PluginCore, event: unknown) => void;
  render?: (context: RenderContext) => ReactNode;
}

export interface PanelItem extends Record<string, unknown> {
  id: string;
  when?: (core: PluginCore, node?: unknown) => boolean;
  render: (context: RenderContext) => ReactNode;
}

export interface ViewModeItem extends Record<string, unknown> {
  id: string;
  label: string;
  title?: string;
  icon?: string | ReactNode;
  available?: (core: PluginCore) => boolean;
  enter?: (core: PluginCore) => void;
  render: (context: RenderContext & { exit: () => void }) => ReactNode;
}

export interface ModeItem extends Record<string, unknown> {
  id: string;
  label: string;
  title?: string;
  icon?: string | ReactNode;
  available?: (core: PluginCore) => boolean;
  onSelect?: (context: RenderContext & { sidebarProps: unknown; mtimeMs: unknown }) => void;
  render: (context: RenderContext) => ReactNode;
}

export interface KeybindingItem extends Record<string, unknown> {
  id: string;
  key: string;
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  handler: (core: PluginCore, event: unknown) => boolean | void;
}

export interface FilterInput {
  /** Node ids to keep visible; an array is converted to a Set. */
  matches: Set<number> | number[];
  activeId?: number | null;
  emptyText?: string;
  onReveal?: (id: number) => void;
}

export interface NormalizedFilter {
  matches: Set<number>;
  activeId: number | null;
  emptyText: string;
  onReveal: ((id: number) => void) | null;
}

export interface PluginCore {
  readonly apiVersion: number;
  readonly version: string;
  readonly owner: string;
  readonly React: ReactLike;
  readonly h: CreateElement;
  readonly storagePrefix: string;
  readonly prefix: string;
  classOf(name: string): string;

  translate(key: string): string;
  getText(): string | null;
  getTree(): TreeModel | null;
  getSelectedNode(): unknown;
  getSelectedPath(): string;
  selectPath(path: string): boolean;
  getVisibleNodeIds(): number[];
  isNodeOpen(id: number): boolean;
  selectNode(id: number, focus?: boolean): boolean;
  toggleNode(id: number): void;
  enterView(viewId: string, targetNodeId?: number | null): boolean;
  /** Selects the shared Find bar's Filter / JSONPath mode and reveals it. */
  setFindMode(mode: 'search' | 'filter' | 'query'): boolean;
  expandAll(): void;
  collapseAll(): void;
  expandToLevel(level: number): void;
  refreshTree(): void;
  copy(text: string): boolean;
  scrollToTop(): void;
  getStorageKey(): string;
  getPluginStorageKey(name: string): string;
  getSavedState(): unknown;
  patchState(patch: unknown): void;
  canLocateSource(): boolean;
  locateSource(): boolean;
  reportError(error: unknown): void;

  /** Subscribe to selection/tree changes; returns an unsubscribe function. */
  onSelection(handler: (snapshot: SelectionSnapshot) => void): () => void;

  toolbar: { add(item: ToolbarItem): () => void };
  footer: { add(item: ToolbarItem): () => void };
  rowActions: { add(item: RowActionItem): () => void };
  panels: { add(item: PanelItem): () => void };
  /** Shared result dock pages: value analysis, JSONPath, type generation, filter results. */
  results: ResultDockController;
  viewModes: { add(item: ViewModeItem): () => void };
  modes: { add(item: ModeItem): () => void };
  keybindings: { add(item: KeybindingItem): () => void };

  /** Registers a component-owned CSS rule for this activation. */
  styles: { add(css: string): () => void };
  /** Registers a display transform `tree => tree` for this activation. */
  treeTransforms: { add(transform: (tree: TreeModel) => TreeModel): () => void };
  /** Adds locale messages for this activation; returns a disposer. */
  locale: { add(messages: Record<string, Record<string, string>>): () => void };

  /** API v3 filter stack: all layers compose by set intersection. */
  filters: {
    add(filter: FilterInput): () => void;
    resetOpen(): void;
  };
  /** Legacy single-slot filter API; one owning activation at a time. */
  filter: {
    set(filter: FilterInput | null): void;
    clear(): void;
    resetOpen(): void;
  };
}

export interface DshJsonTreeApi {
  readonly version: string;
  readonly apiVersion: number;
  register(feature: PluginFeature | ((core: PluginCore) => void)): () => void;
  __reportError(owner: string, error: unknown): void;
}

declare global {
  interface Window {
    DshJsonTree?: DshJsonTreeApi;
  }
}
