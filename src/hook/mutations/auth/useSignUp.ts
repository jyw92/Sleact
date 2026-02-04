import {useMutation} from '@tanstack/react-query';
import {signUp} from '../../../api/auth';
import type {IUser, SignUpRequest, UseMutationCallback} from '../../../typings/types';
import type {AxiosError} from 'axios';

export function useSignUp(callbacks?: UseMutationCallback) {
  return useMutation<IUser, AxiosError, SignUpRequest>({
    mutationFn: signUp,
    onSuccess: (data) => {
      if (callbacks?.onSuccess) callbacks.onSuccess(data);
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
