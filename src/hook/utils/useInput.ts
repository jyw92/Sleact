import {useCallback, useState, type ChangeEvent, type Dispatch, type SetStateAction} from 'react';

type ReturnTypes<T extends string = string> = [
  T,
  (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void,
  Dispatch<SetStateAction<T>>,
];

const useInput = <T extends string = string>(initialValue: T): ReturnTypes<T> => {
  const [value, setValue] = useState<T>(initialValue);
  const handler = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.preventDefault();
    setValue(e.target.value as T);
  }, []);

  return [value, handler, setValue];
};

export default useInput;
