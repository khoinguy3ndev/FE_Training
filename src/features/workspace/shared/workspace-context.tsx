import { useReducer } from "react";
import {
  WorkspaceContext,
  WorkspaceDispatchContext,
  workspaceReducer,
  initialWorkspaceState,
} from "./context";

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(workspaceReducer, initialWorkspaceState);

  return (
    <WorkspaceContext.Provider value={state}>
      <WorkspaceDispatchContext.Provider value={dispatch}>
        {children}
      </WorkspaceDispatchContext.Provider>
    </WorkspaceContext.Provider>
  );
}