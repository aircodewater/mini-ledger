import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-full bg-amber-50 p-6 text-slate-900">
          <h1 className="text-lg font-semibold text-amber-900">页面加载出错</h1>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-white p-3 text-sm shadow ring-1 ring-amber-200">
            {this.state.error.message}
          </pre>
          <p className="mt-3 text-sm text-slate-600">
            请按 F12 打开开发者工具，查看 Console 里的完整报错。若你是直接双击打开的
            index.html，请改为在项目目录运行开发服务器（见 README）。
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
