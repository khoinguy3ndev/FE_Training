import { createContext } from "react";
import type { SortOption, ViewMode, WorkspaceAction } from "./types";
import type { Board } from "@/shared/lib/types";

export type WorkspaceState = {
    searchQuery: string;
    sortBy: SortOption;
    viewMode: ViewMode;
};

export type WorkspaceContextType = WorkspaceState & {
    boards: Board[];
};

export type WorkspaceDispatchContextType = {
    dispatch: React.Dispatch<WorkspaceAction>;
};

// Initial state for reducer
export const initialWorkspaceState: WorkspaceState = {
    searchQuery: '',
    sortBy: 'recent',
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
            return initialWorkspaceState;
        default:
            return state;
    }
}

export const WorkspaceContext = createContext<WorkspaceContextType>({
    ...initialWorkspaceState,
    boards: [],
});

export const WorkspaceDispatchContext = createContext<WorkspaceDispatchContextType>({
    dispatch: () => {},
});