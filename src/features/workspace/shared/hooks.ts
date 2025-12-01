import { useContext, useCallback } from "react";
import { WorkspaceContext, WorkspaceDispatchContext } from "./context";
import type { SortOption, ViewMode } from "./types";

/**
 * Hook to access workspace state (searchQuery, sortBy, viewMode, boards)
 */
export function useWorkspaceState() {
    const context = useContext(WorkspaceContext);
    if (!context) {
        throw new Error("useWorkspaceState must be used within a WorkspaceProvider");
    }
    return context;
}

/**
 * Hook to access workspace dispatch actions
 */
export function useWorkspaceDispatch() {
    const { dispatch } = useContext(WorkspaceDispatchContext);
    
    const setSearchQuery = useCallback((query: string) => {
        dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    }, [dispatch]);

    const setSortBy = useCallback((option: SortOption) => {
        dispatch({ type: 'SET_SORT_BY', payload: option });
    }, [dispatch]);

    const setViewMode = useCallback((mode: ViewMode) => {
        dispatch({ type: 'SET_VIEW_MODE', payload: mode });
    }, [dispatch]);

    const resetFilters = useCallback(() => {
        dispatch({ type: 'RESET_FILTERS' });
    }, [dispatch]);

    return {
        dispatch,
        setSearchQuery,
        setSortBy,
        setViewMode,
        resetFilters,
    };
}

/**
 * Combined hook for both state and dispatch
 */
export function useWorkspace() {
    const state = useWorkspaceState();
    const actions = useWorkspaceDispatch();
    
    return {
        ...state,
        ...actions,
    };
}
