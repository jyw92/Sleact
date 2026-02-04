import React, {useCallback, useState} from 'react';
import {Button, Form, Header, Input, Label, LinkContainer} from './styles';
import {Link, Navigate, useNavigate} from 'react-router';
import {useSignUp} from '../../hook/mutations/auth/useSignUp';
import {useUserData} from '../../hook/queries/useUserData';

export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>('');
  const [nickname, setNickname] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [passwordCheck, setPasswordCheck] = useState<string>('');

  const [mismatchError, setMismatchError] = useState<boolean>(false);

  const {data: userData} = useUserData();
  const {mutate: signUp, isPending: signUpIsPending} = useSignUp({
    onSuccess: () => {
      alert('회원가입이 완료되었습니다.');
      navigate('/signin');
    },
    onError: (error) => {
      console.error('회원가입실패', error);
    },
  });

  // 1. 이메일
  const onChangeEmail = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  // 2. 닉네임
  const onChangeNickname = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNickname(e.target.value);
  }, []);

  // 3. 비밀번호 변경 시
  const onChangePassword = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setPassword(value);
      // 비밀번호 확인창에 값이 있다면, 즉시 비교해서 에러 갱신
      setMismatchError(passwordCheck !== value);
    },
    [passwordCheck],
  );

  // 4. 비밀번호 확인
  const onChangePasswordCheck = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setPasswordCheck(value);
      // 원본 비밀번호와 다르면 에러 true
      setMismatchError(password !== value);
    },
    [password],
  );

  const onSubmit = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();

      //유효성 검사
      if (!mismatchError && email && nickname && password && passwordCheck) {
        signUp({email, nickname, password});
      }
    },
    [email, nickname, password, passwordCheck, mismatchError, signUp],
  );

  // 이미 로그인된 유저 리다이렉트 (v6 방식)
  if (userData) {
    return <Navigate to="/workspace/sleact/channel/일반" replace />;
  }

  return (
    <div id="container">
      <Header>Sleact</Header>
      <Form onSubmit={onSubmit}>
        <Label id="email-label">
          <span>이메일 주소</span>
          <div>
            <Input type="email" id="email" value={email} onChange={onChangeEmail} disabled={signUpIsPending} />
          </div>
        </Label>
        <Label id="nickname-label">
          <span>닉네임</span>
          <div>
            <Input type="text" id="nickname" value={nickname} onChange={onChangeNickname} disabled={signUpIsPending} />
          </div>
        </Label>
        <Label>
          <span>비밀번호</span>
          <div>
            <Input
              type="password"
              name="password"
              value={password}
              onChange={onChangePassword}
              disabled={signUpIsPending}
            />
          </div>
        </Label>
        <Label>
          <span>비밀번호 확인</span>
          <div>
            <Input
              type="password"
              name="passwordCheck"
              value={passwordCheck}
              onChange={onChangePasswordCheck}
              disabled={signUpIsPending}
            />
          </div>
        </Label>
        {mismatchError && passwordCheck && (
          <div style={{color: 'red', marginTop: '5px'}}>비밀번호가 일치하지 않습니다.</div>
        )}
        <Button disabled={signUpIsPending}>회원가입</Button>
      </Form>
      <LinkContainer>
        이미 회원이신가요?&nbsp;<Link to="/signin">로그인 하러가기</Link>
      </LinkContainer>
    </div>
  );
}
