import { memo, useState, useCallback, FC } from "react";

// 1. 定义组件的props类型
interface BbbProps {
  onClick: () => void; // 明确指定onClick是一个无参数无返回值的函数
}

// 2. 使用 React.FC 和 memo 组合
const MemoBbb: FC<BbbProps> = memo(function Bbb({ onClick }) {
  console.log('Bbb 渲染');
  return <div onClick={onClick}>点击</div>;
});

function App() {
  const [count, setCount] = useState(0);
  
  // 3. 使用 useCallback 缓存函数引用
  // 空依赖数组确保函数引用不变
  const handleClick = useCallback(() => {
    console.log('点击事件');
  }, []);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        更新次数: {count}
      </button>
      {/* 
        4. 传递类型安全的props 
        MemoBbb 只有在 onClick 变化时才会重渲染
      */}
      <MemoBbb onClick={handleClick} />
    </div>
  );
}
export default App;