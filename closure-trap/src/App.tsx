// import { useEffect, useState } from 'react';

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     setInterval(() => {
//       setCount(prevCount => prevCount + 1); // 从参数获取最新 state
//     }, 1000);
//   }, []);

//   return <div>{count}</div>;
// }

// export default App;

import { useEffect, useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(count);
    const timer = setInterval(() => {
      setCount(count + 1);
    }, 1000);

    return () => {
      clearInterval(timer); // 清理定时器
    };
  }, [count]); // 依赖 count，变化时重新执行 effect

  return <div>{count}</div>;
}

export default App;