import CricketerCard from './CricketerCard';
import type { Cricketer } from '@/backend';

interface CricketerGridProps {
  cricketers: Cricketer[];
}

export default function CricketerGrid({ cricketers }: CricketerGridProps) {
  if (cricketers.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No cricketers found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {cricketers.map((cricketer, index) => (
        <CricketerCard key={`${cricketer.name}-${index}`} cricketer={cricketer} />
      ))}
    </div>
  );
}
