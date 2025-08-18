import { useReducer } from "react";

// 定义状态类型
interface Data {
  result: number;
}

// 定义操作类型
interface Action {
  type: 'add' | 'minus';
  num: number;
}

// reducer 处理函数（集中管理状态更新逻辑）
function reducer(state: Data, action: Action) {
  switch(action.type) {
    case 'add': 
      return { result: state.result + action.num };
    case 'minus': 
      return { result: state.result - action.num };
    default:
      return state;
  }
}

function App() {
  // 使用 useReducer 管理复杂状态
  const [res, dispatch] = useReducer(reducer, { result: 0 });

  return (
    <div>
      {/* 通过 dispatch 发送操作指令 */}
      <div onClick={() => dispatch({ type: 'add', num: 2 })}>加</div>
      <div onClick={() => dispatch({ type: 'minus', num: 1 })}>减</div>
      <div>{res.result}</div>
    </div>
  );
}
export default App;