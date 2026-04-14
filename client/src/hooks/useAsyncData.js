import { useCallback, useEffect, useState } from 'react';

function useAsyncData(loader, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const execute = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const result = await loader();
      setData(result);
      return result;
    } catch (loadError) {
      const message =
        loadError?.response?.data?.message ||
        loadError?.message ||
        'Unable to load data.';
      setError(message);
      throw loadError;
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    execute().catch(() => {});
  }, [execute]);

  return { data, error, loading, setData, refetch: execute };
}

export default useAsyncData;
