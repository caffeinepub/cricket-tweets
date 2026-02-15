import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy } from 'lucide-react';
import type { Record_ } from '@/backend';

interface RecordsTableProps {
  records: Record_[];
}

export default function RecordsTable({ records }: RecordsTableProps) {
  if (records.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No records found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 mt-6">
      {records.map((record, index) => (
        <Card key={`${record.title}-${index}`} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary flex-shrink-0" />
                  <CardTitle className="text-xl">{record.title}</CardTitle>
                </div>
                <CardDescription className="text-base">{record.description}</CardDescription>
              </div>
              {record.year && (
                <Badge variant="secondary" className="flex-shrink-0">
                  {record.year}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Holder:</span>
                <span className="font-semibold">{record.holder}</span>
              </div>
              <div className="hidden sm:block text-muted-foreground">•</div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Value:</span>
                <span className="font-semibold text-primary">{record.value}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
