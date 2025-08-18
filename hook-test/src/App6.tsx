import { createContext, useContext } from 'react';

// 创建 Context 对象（默认值 111）
const countContext = createContext(111);

function Aaa() {
  // 在父组件提供新的 Context 值
  return (
    <countContext.Provider value={222}>
      <Bbb />
    </countContext.Provider>
  );
} 

function Bbb() {
  return <Ccc />; // 中间组件不需要传递 props
}

function Ccc() {
  // 在子孙组件直接获取 Context 值
  const count = useContext(countContext);
  return <h2>Context 值: {count}</h2>;
}
export default Aaa;