import { useState, useEffect } from 'react';
import { mockPublications, type Publication } from '@/constants/mockData';

type UsePublicationsResult = {
  publications: Publication[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
};

export const usePublications = (): UsePublicationsResult => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPublications = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setPublications(mockPublications);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch publications')
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPublications();
  }, []);

  return {
    publications,
    isLoading,
    error,
    refetch: fetchPublications,
  };
};
