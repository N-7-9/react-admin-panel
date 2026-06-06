import { Component, type ReactNode, type ErrorInfo } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-surface-400 p-8">
          <div className="max-w-md text-center">
            <span className="text-6xl">💥</span>
            <h1 className="mt-4 text-xl font-semibold text-gray-100">页面出错了</h1>
            <p className="mt-2 text-sm text-gray-500">
              {this.state.error?.message ?? '发生了意外错误'}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null })
                window.location.reload()
              }}
              className="mt-6 rounded-xl bg-accent-blue px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-blue/80"
            >
              重新加载
            </button>
            <details className="mt-4 text-left">
              <summary className="cursor-pointer text-xs text-gray-600">错误详情</summary>
              <pre className="mt-2 max-h-40 overflow-auto rounded-lg bg-surface-300 p-3 text-xs text-gray-500">
                {this.state.error?.stack}
              </pre>
            </details>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
