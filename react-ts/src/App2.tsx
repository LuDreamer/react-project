import { useRef } from 'react';

function Demo() {
  const inputRef = useRef<HTMLInputElement>(null);
  
  // 保存普通数据（MutableRefObject，current可修改）
  const timerRef = useRef<number | null>(null);
  
  // 示例：修改普通数据
  const startTimer = () => {
    timerRef.current = window.setInterval(() => {}, 1000);
  };
  
  return <input ref={inputRef} />;
}

export default Demo;