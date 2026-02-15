import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, ArrowUpDown } from 'lucide-react';

interface RecordsControlsProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortOrder: 'asc' | 'desc';
  onSortChange: (order: 'asc' | 'desc') => void;
}

export default function RecordsControls({
  searchTerm,
  onSearchChange,
  sortOrder,
  onSortChange,
}: RecordsControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search records by title, holder, or description..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>
      <Button
        variant="outline"
        onClick={() => onSortChange(sortOrder === 'asc' ? 'desc' : 'asc')}
        className="flex items-center gap-2"
      >
        <ArrowUpDown className="h-4 w-4" />
        Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
      </Button>
    </div>
  );
}
