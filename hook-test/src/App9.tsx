import { useMemo, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [items] = useState([1, 2, 3, 4, 5]);
  
  // 使用 useMemo 缓存计算结果
  const filteredItems = useMemo(() => {
    console.log('重新计算');
    return items.filter(item => item > count);
  }, [count, items]); // 当 count 或 items 变化时重新计算

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        更新过滤值: {count}
      </button>
      <ul>
        {filteredItems.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default App;