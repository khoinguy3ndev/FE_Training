import { useMemo, useContext } from "react";
import type { Board } from "@/shared/lib/types";
import type { SortOption } from "./types";
import { WorkspaceContext, WorkspaceDispatchContext } from "./context";

// Custom hook to filter and sort boards
export function useFilteredBoards(boards: Board[], searchQuery: string, sortBy: SortOption): Board[] {
  return useMemo(() => {
    // Filter by search query
    let result = boards;
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = boards.filter(
        (board) =>
          board.title.toLowerCase().includes(query) ||
          board.description?.toLowerCase().includes(query)
      );
    }

    // Sort boards
    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'az':
          return a.title.localeCompare(b.title);
        case 'za':
          return b.title.localeCompare(a.title);
        case 'recent':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        default:
          return 0;
      }
    });
  }, [boards, searchQuery, sortBy]);
}

// Custom hook to access workspace state
export function useWorkspaceState() {
  return useContext(WorkspaceContext);
}

// Custom hook to access workspace dispatch
export function useWorkspaceDispatch() {
  return useContext(WorkspaceDispatchContext);
}
