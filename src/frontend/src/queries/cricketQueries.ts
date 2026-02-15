import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import type { Cricketer, Record_ } from '@/backend';

export function useCricketers() {
  const { actor, isFetching } = useActor();

  return useQuery<Cricketer[]>({
    queryKey: ['cricketers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCricketers();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useRecords() {
  const { actor, isFetching } = useActor();

  return useQuery<Record_[]>({
    queryKey: ['records'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecords();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
