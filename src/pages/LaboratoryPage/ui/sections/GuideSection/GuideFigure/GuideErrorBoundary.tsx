import { Component, type ReactNode } from "react";

type GuideErrorBoundaryProps = {
  children: ReactNode;
  onError?: () => void;
};

type GuideErrorBoundaryState = {
  hasError: boolean;
};

/** Збій чанка, моделі чи WebGL гасить лише 3D — картинка під ним лишається. */
class GuideErrorBoundary extends Component<
  GuideErrorBoundaryProps,
  GuideErrorBoundaryState
> {
  state: GuideErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): GuideErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export default GuideErrorBoundary;
