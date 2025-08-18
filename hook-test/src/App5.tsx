// import { useEffect, useRef } from "react";

// function App() {
//   // 创建 ref 引用（初始值为 null）
//   const inputRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     // 组件挂载后自动聚焦输入框
//     inputRef.current?.focus();
//   }, []); // 空依赖数组确保只执行一次

//   return <input ref={inputRef} />;
// }
import { useRef, useState } from "react";

function App() {
  // 创建 ref 保存不触发渲染的值
  const numRef = useRef<number>(0);
  const [, forceRender] = useState(0); // 用于强制渲染

  return (
    <div>
      <div onClick={() => {
        numRef.current += 1; // 修改 ref 不会触发重新渲染
        forceRender(Math.random()); // 手动触发渲染
      }}>
        {numRef.current} {/* 显示更新后的值 */}
      </div>
    </div>
  );
}

export default App;