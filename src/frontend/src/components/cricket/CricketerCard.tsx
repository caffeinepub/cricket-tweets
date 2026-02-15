import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { User } from 'lucide-react';
import type { Cricketer } from '@/backend';

interface CricketerCardProps {
  cricketer: Cricketer;
}

export default function CricketerCard({ cricketer }: CricketerCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all hover:border-primary/50 group">
      <CardHeader className="p-0">
        <div className="relative aspect-[3/4] bg-muted overflow-hidden">
          {!imageError ? (
            <img
              src={cricketer.imageUrl}
              alt={`${cricketer.name} - ${cricketer.country || 'International'} cricketer`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
              <User className="h-20 w-20 text-muted-foreground/30" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-1">
        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{cricketer.name}</h3>
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          {cricketer.country && <span className="flex items-center">{cricketer.country}</span>}
          {cricketer.era && (
            <>
              {cricketer.country && <span>•</span>}
              <span>{cricketer.era}</span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
