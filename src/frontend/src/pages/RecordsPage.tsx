import { useState, useMemo } from 'react';
import { useRecords } from '@/queries/cricketQueries';
import RecordsTable from '@/components/cricket/RecordsTable';
import RecordsControls from '@/components/cricket/RecordsControls';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, BookOpen } from 'lucide-react';
import type { Record_ } from '@/backend';

export default function RecordsPage() {
  const { data: records, isLoading, error } = useRecords();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredAndSortedRecords = useMemo(() => {
    if (!records) return [];

    let filtered = records.filter(
      (record) =>
        record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.holder.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      const comparison = a.title.localeCompare(b.title);
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [records, searchTerm, sortOrder]);

  return (
    <div className="container py-12">
      <div className="mb-8 space-y-2">
        <div className="flex items-center space-x-3">
          <BookOpen className="h-8 w-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">Cricket Records</h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Explore the most remarkable achievements and milestones in cricket history.
        </p>
      </div>

      <RecordsControls
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />

      {isLoading && (
        <div className="space-y-4 mt-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-20 w-full" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="mt-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Failed to load records. Please try again later.</AlertDescription>
        </Alert>
      )}

      {records && <RecordsTable records={filteredAndSortedRecords} />}
    </div>
  );
}
