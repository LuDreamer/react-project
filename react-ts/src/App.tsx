// App.tsx 中关于 JSX 类型的示例
interface AaaProps {
  name: string;
  content?: React.ReactElement; // 或 React.ReactNode
}

function Aaa(props: AaaProps) {
  return <div>aaa, {props.name}{props.content}</div>
}

function App() {
  return <div>
    <Aaa name="guang" content={<span>content</span>}></Aaa>
  </div>
}

export default App;