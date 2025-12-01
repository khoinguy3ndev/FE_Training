export type SortOption = 'az' | 'za' | 'recent' | 'oldest';

export type ViewMode = "grid" | "list";

// Action types for workspace reducer
export type WorkspaceAction =
    | { type: 'SET_SEARCH_QUERY'; payload: string }
    | { type: 'SET_SORT_BY'; payload: SortOption }
    | { type: 'SET_VIEW_MODE'; payload: ViewMode }
    | { type: 'RESET_FILTERS' };