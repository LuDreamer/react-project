import React, { useState, Suspense } from "react";
import { Button } from "antd";
import "antd/dist/reset.css";
import ErrorBoundary from "./ErrorBoundary";

// 优化：明确 ms 为数字类型
const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(() => {
      console.log(`延迟了${ms}毫秒`);
      resolve();
    }, ms);
  });

// 动态导入弹窗组件（延迟 2 秒）
const LazyModal = React.lazy(() => delay(2000).then(() => import("./MyModal")));

// 可控错误的测试组件
const BadComponent = ({ shouldError = false }) => {
  if (shouldError) {
    throw new Error("测试错误边界捕获");
  }
  return <div>正常内容（点击"触发错误"按钮可测试错误捕获）</div>;
};

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldError, setShouldError] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column", // 垂直排列按钮和内容区
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: 20, // 按钮间间距
      }}
    >
      {/* 操作按钮区域 */}
      <div style={{ display: "flex", gap: 10 }}>
        <Button
          type='primary'
          onClick={openModal}
          style={{ width: "100px", height: "40px", fontSize: "16px" }}
        >
          打开弹窗
        </Button>
        <Button
          type='primary'
          danger
          onClick={() => setShouldError(true)}
          style={{ width: "100px", height: "40px", fontSize: "16px" }}
        >
          触发错误
        </Button>
      </div>

      {/* 错误边界 + 懒加载区域 */}
      <ErrorBoundary>
        <Suspense fallback={<div>加载中……</div>}>
          {/* 弹窗组件（延迟加载） */}
          <LazyModal isOpen={isOpen} onClose={closeModal} />

          {/* 错误测试组件 */}
          <BadComponent shouldError={shouldError} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default App;
