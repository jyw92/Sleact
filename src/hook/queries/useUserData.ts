import {useQuery} from '@tanstack/react-query';
import {fetchUser} from '../../api/auth';

export function useUserData() {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => fetchUser(),
  });
}
