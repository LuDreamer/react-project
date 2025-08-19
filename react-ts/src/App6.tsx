import React, { HTMLAttributes } from "react";

interface CccProps extends HTMLAttributes<HTMLDivElement> {
  // 自定义属性
} 

function Ccc(props: CccProps) {
  return <div {...props}>ccc</div>
}

function App() {
  return <div>
    <Ccc style={{ color: 'red' }} onClick={() => console.log('click')}>
      <button>7777</button>
    </Ccc>
  </div>
}

export default App;