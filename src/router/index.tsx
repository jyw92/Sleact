import {lazy, Suspense} from 'react';
import {Navigate, Route, Routes} from 'react-router';

const SignIn = lazy(() => import('../pages/SignIn'));
const SignUp = lazy(() => import('../pages/SignUp'));
const PostWrite = lazy(() => import('../pages/PostWrite'));

export default function RootRoute() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={'/signin'} replace />} />
      <Route
        path="/signin"
        element={
          <Suspense fallback={<div>로그인 화면 불러오는중...</div>}>
            <SignIn />
          </Suspense>
        }
      />
      <Route
        path="/signup"
        element={
          <Suspense fallback={<div>회원가입 화면 불러오는 중...</div>}>
            <SignUp />
          </Suspense>
        }
      />
      <Route
        path="/postwrite"
        element={
          <Suspense fallback={<div>렌더링중...</div>}>
            <PostWrite />
          </Suspense>
        }
      />
    </Routes>
  );
}
