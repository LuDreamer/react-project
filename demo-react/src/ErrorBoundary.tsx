import React from "react";
import { Alert, Button } from "antd";

// 定义 ErrorBoundary 的 props 类型，包含 children
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

// 定义 ErrorBoundary 的 state 类型
interface ErrorBoundaryState {
  hasError: boolean;
  errorMsg: string;
}

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  // 初始化 state
  state: ErrorBoundaryState = {
    hasError: false,
    errorMsg: "",
  };

  // 捕获子组件错误，更新 state
  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      errorMsg: error.message || "发生未知错误",
    };
  }

  // 重置错误状态的方法
  resetError = () => {
    this.setState({ hasError: false, errorMsg: "" });
  };

  render() {
    if (this.state.hasError) {
      // 错误时显示 Alert 和重试按钮
      return (
        <Alert
          message='组件出错了'
          description={this.state.errorMsg}
          type='error'
          showIcon
          style={{ margin: "20px", maxWidth: 400 }}
          action={
            <Button size='small' onClick={this.resetError}>
              重试
            </Button>
          }
        />
      );
    }
    // 无错误时，渲染子组件（this.props.children 现在类型正确）
    return this.props.children;
  }
}

export default ErrorBoundary;
