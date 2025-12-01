import { Filter, ArrowUpAZ, ArrowDownAZ, Clock, Calendar, Grid, List, Search, X } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { Input } from '@/shared/ui/input';
import { useWorkspaceState, useWorkspaceDispatch } from '../shared/hooks';

export function WorkspaceFilter() {
    console.log("%cWorkspaceFilter rendered", "color: red");

    const { searchQuery, sortBy, viewMode } = useWorkspaceState();
    const dispatch = useWorkspaceDispatch();

    const getSortLabel = () => {
        switch (sortBy) {
            case 'az': return 'A-Z';
            case 'za': return 'Z-A';
            case 'recent': return 'Most Recent';
            case 'oldest': return 'Least Recent';
            default: return 'Sort';
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value });
    };

    const clearSearch = () => {
        dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
    };

    return (
        <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
                {/* Search Input */}
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Search boards..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="pl-9 pr-9"
                    />
                    {searchQuery && (
                        <button
                            onClick={clearSearch}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {/* Sort Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <Filter className="h-4 w-4" />
                            Sort: {getSortLabel()}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={() => dispatch({ type: 'SET_SORT_BY', payload: 'az' })}>
                            <ArrowUpAZ className="w-4 h-4 mr-2" />
                            A-Z
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => dispatch({ type: 'SET_SORT_BY', payload: 'za' })}>
                            <ArrowDownAZ className="w-4 h-4 mr-2" />
                            Z-A
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => dispatch({ type: 'SET_SORT_BY', payload: 'recent' })}>
                            <Clock className="w-4 h-4 mr-2" />
                            Most Recent
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => dispatch({ type: 'SET_SORT_BY', payload: 'oldest' })}>
                            <Calendar className="w-4 h-4 mr-2" />
                            Least Recent
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                <Button
                    size="sm"
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: 'grid' })}
                    className="h-8 w-8 p-0"
                >
                    <Grid className="h-4 w-4" />
                </Button>
                <Button
                    size="sm"
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: 'list' })}
                    className="h-8 w-8 p-0"
                >
                    <List className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}