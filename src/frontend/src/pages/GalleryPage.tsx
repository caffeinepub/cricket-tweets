import { useCricketers } from '@/queries/cricketQueries';
import CricketerGrid from '@/components/cricket/CricketerGrid';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Users } from 'lucide-react';

export default function GalleryPage() {
  const { data: cricketers, isLoading, error } = useCricketers();

  return (
    <div className="container py-12">
      <div className="mb-8 space-y-2">
        <div className="flex items-center space-x-3">
          <Users className="h-8 w-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">Cricketers Gallery</h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Celebrating the legends who shaped the game of cricket across generations.
        </p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-64 w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Failed to load cricketers. Please try again later.</AlertDescription>
        </Alert>
      )}

      {cricketers && <CricketerGrid cricketers={cricketers} />}
    </div>
  );
}
