import { Component } from "react";

// If WebGL is unavailable or the scene throws, fall back to the static placeholder.
export default class InstrumentBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("3D instrument failed to start, showing fallback:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
