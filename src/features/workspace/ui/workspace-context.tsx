import { useMemo, useReducer } from "react";
import { 
    WorkspaceContext, 
    WorkspaceDispatchContext,
    workspaceReducer,
    initialWorkspaceState 
} from "@/features/workspace/shared/context";
import { useBoardStore } from "@/shared/stores/useBoardStore";
import { useParams } from "react-router";

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(workspaceReducer, initialWorkspaceState);
    const { workspaceId } = useParams<{ workspaceId: string }>();
    const { boards } = useBoardStore();

    // Get boards for this workspace
    const workspaceBoards = boards.filter(
        (board) => board.workspaceId === workspaceId
    );

    // Filter and sort boards
    const filteredAndSortedBoards = useMemo(() => {
        const filtered = workspaceBoards.filter(
            (board) =>
                board.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                board.description
                    ?.toLowerCase()
                    .includes(state.searchQuery.toLowerCase())
        );

        switch (state.sortBy) {
            case "az":
                return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
            case "za":
                return [...filtered].sort((a, b) => b.title.localeCompare(a.title));
            case "recent":
                return [...filtered].sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );
            case "oldest":
                return [...filtered].sort(
                    (a, b) =>
                        new Date(a.createdAt).getTime() -
                        new Date(b.createdAt).getTime()
                );
            default:
                return filtered;
        }
    }, [workspaceBoards, state.searchQuery, state.sortBy]);

    const contextValue = useMemo(() => ({
        ...state,
        boards: filteredAndSortedBoards,
    }), [state, filteredAndSortedBoards]);

    const dispatchValue = useMemo(() => ({
        dispatch,
    }), [dispatch]);

    return (
        <WorkspaceContext value={contextValue}>
            <WorkspaceDispatchContext value={dispatchValue}>
                {children}
            </WorkspaceDispatchContext>
        </WorkspaceContext>
    );
}