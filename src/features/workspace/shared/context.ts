import { createContext } from "react";
import type { SortOption, ViewMode, WorkspaceAction } from "./types";

// State type
export type WorkspaceState = {
    searchQuery: string;
    sortBy: SortOption;
    viewMode: ViewMode;
};

// Initial state
export const initialWorkspaceState: WorkspaceState = {
    searchQuery: '',
    sortBy: 'az',
    viewMode: 'grid',
};

// Reducer function
export function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
    switch (action.type) {
        case 'SET_SEARCH_QUERY':
            return { ...state, searchQuery: action.payload };
        case 'SET_SORT_BY':
            return { ...state, sortBy: action.payload };
        case 'SET_VIEW_MODE':
            return { ...state, viewMode: action.payload };
        case 'RESET_FILTERS':
            return { ...initialWorkspaceState, viewMode: state.viewMode };
        default:
            return state;
    }
}

// Dispatch context type
export type WorkspaceDispatchContextType = React.Dispatch<WorkspaceAction>;

// Contexts
export const WorkspaceContext = createContext<WorkspaceState>(initialWorkspaceState);

export const WorkspaceDispatchContext = createContext<WorkspaceDispatchContextType>(() => {});