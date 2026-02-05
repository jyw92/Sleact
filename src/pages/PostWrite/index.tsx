import {useRef, useCallback} from 'react';
import {useForm, type SubmitHandler} from 'react-hook-form';
// import axios from 'axios'; // 1. API 전송을 위해 axios 임포트

// --- Toast UI Editor Imports ---
import {Editor} from '@toast-ui/react-editor';
import {Editor as ToastEditorCore} from '@toast-ui/editor';
import '@toast-ui/editor/dist/toastui-editor.css';
import '@toast-ui/editor/dist/i18n/ko-kr'; // 한국어
import colorSyntax from '@toast-ui/editor-plugin-color-syntax';
import 'tui-color-picker/dist/tui-color-picker.css';
import '@toast-ui/editor-plugin-color-syntax/dist/toastui-editor-plugin-color-syntax.css';

// --- [버그 수정] 컬러 피커 "OK" 버튼 한글 패치 ---
ToastEditorCore.setLanguage('ko-KR', {OK: '확인', Cancel: '취소'});

// --- 폼 데이터 타입 정의 ---
interface PostFormValues {
  title: string;
}

export default function PostWrite() {
  // React Hook Form 설정
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<PostFormValues>({
    mode: 'onSubmit',
    defaultValues: {title: ''},
  });

  // 에디터 접근용 Ref
  const editorRef = useRef<Editor>(null);

  // --- [저장 로직] ---
  const onSubmit: SubmitHandler<PostFormValues> = useCallback(async (data) => {
    // 1. 에디터에서 HTML 내용 꺼내기
    const contentHtml = editorRef.current?.getInstance().getHTML() || '';

    // 2. 에디터 내용 빈값 체크 (필수)
    if (contentHtml === '<p><br></p>' || !contentHtml.trim()) {
      alert('내용을 입력해주세요!');
      return;
    }

    // 3. 서버로 보낼 최종 데이터 구성
    const payload = {
      title: data.title,
      contents: [contentHtml], // 요청하신 대로 배열로 감쌈
    };

    console.log('=== [서버 전송 시작] ===', payload);

    try {
      // 4. 실제 API 호출 (예시)
      // await axios.post('/api/posts', payload);

      alert('저장 성공! (콘솔에 데이터가 찍혔습니다)');
      // navigate('/list'); // 저장 후 목록으로 이동
    } catch (error) {
      console.error('저장 실패:', error);
      alert('저장 중 오류가 발생했습니다.');
    }
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-8 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">게시글 작성</h2>

        {/* ✨ [핵심 수정] 
          렌더링 중 Ref 접근 에러를 막기 위해 화살표 함수로 감싸서 실행 
        */}
        <form onSubmit={(e) => handleSubmit(onSubmit)(e)}>
          {/* 제목 입력 */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              제목 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('title', {
                required: '제목은 필수 입력입니다.',
                minLength: {value: 2, message: '2글자 이상 입력해주세요.'},
              })}
              placeholder="제목을 입력하세요"
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-all
                ${errors.title ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-500'}
              `}
            />
            {errors.title && <p className="text-red-500 text-sm mt-1 ml-1">{errors.title.message}</p>}
          </div>

          {/* 에디터 영역 */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-gray-700 mb-2">내용</label>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <Editor
                ref={editorRef}
                initialValue=" "
                placeholder="내용을 작성해주세요."
                previewStyle="vertical"
                height="500px"
                initialEditType="wysiwyg"
                useCommandShortcut={true}
                hideModeSwitch={true}
                language="ko-KR"
                plugins={[colorSyntax]}
                toolbarItems={[
                  ['heading', 'bold', 'italic', 'strike'],
                  ['hr', 'quote'],
                  ['ul', 'ol', 'task', 'indent', 'outdent'],
                  ['table', 'image', 'link'],
                  ['code', 'codeblock'],
                ]}
              />
            </div>
          </div>

          {/* 버튼 영역 */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="px-6 py-2.5 rounded-lg bg-gray-200 text-gray-700 font-bold hover:bg-gray-300"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-md"
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
