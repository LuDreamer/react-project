import React, { useRef, useEffect, useImperativeHandle } from 'react';

// 定义 ref 暴露的 API 接口
interface RefProps {
  focus: () => void;
}

// 子组件通过 forwardRef 接收 ref
const Guang = React.forwardRef<RefProps>((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // 自定义暴露给父组件的 ref 内容
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current?.focus();
    }
  }));

  return <input ref={inputRef} />;
});

function App() {
  const ref = useRef<RefProps>(null);

  useEffect(() => {
    // 通过 ref 调用子组件暴露的方法
    ref.current?.focus();
  }, []);

  return (
    <div>
      <Guang ref={ref} />
    </div>
  );
}
export default App;