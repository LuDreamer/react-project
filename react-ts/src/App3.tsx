import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';

// Props类型
interface GuangProps {
  name: string;
}

// Ref暴露的方法类型
interface GuangRef {
  aaa: () => void; // 聚焦输入框的方法
}

// 带ref的组件
const WrapedGuang = forwardRef<GuangRef, GuangProps>((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // 自定义暴露给父组件的ref方法
  useImperativeHandle(ref, () => ({
    aaa() {
      inputRef.current?.focus();
    }
  }), [inputRef]);

  return (
    <div>
      <input ref={inputRef} />
      <div>{props.name}</div>
    </div>
  );
});

// 使用组件
function App() {
  const ref = useRef<GuangRef>(null);
  
  useEffect(() => {
    ref.current?.aaa(); // 调用子组件暴露的方法
  }, []);

  return <WrapedGuang name="guang" ref={ref} />;
}

export default App
