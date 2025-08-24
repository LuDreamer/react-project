import React, { CSSProperties, PropsWithChildren, ReactNode } from "react";

type CccProps = PropsWithChildren<{
  content: ReactNode;
  color: CSSProperties["color"];
  styles: CSSProperties;
}>;

function Ccc(props: CccProps) {
  return (
    // 将styles属性应用到根div元素上
    <div style={props.styles}>
      ccc,{props.content}
      {props.children}
    </div>
  );
}

function App() {
  return (
    <div>
      <Ccc
        content={<div>666</div>}
        color='yellow'
        styles={{
          backgroundColor: "blue",
          color: "white", // 可以添加文字颜色使内容更清晰
          padding: "10px", // 增加内边距让样式更明显
        }}
      >
        <button>7777</button>
      </Ccc>
    </div>
  );
}

export default App;
