import axios from 'axios';
import type {IUser, SignUpRequest} from '../typings/types';

//유저데이터
export const fetchUser = async () => {
  const response = await axios.get('/api/users', {
    withCredentials: true,
  });
  return response.data;
};

//회원가입 API함수
export const signUp = async (body: SignUpRequest): Promise<IUser> => {
  const response = await axios.post<IUser>('/api/users', body);
  return response.data;
};
