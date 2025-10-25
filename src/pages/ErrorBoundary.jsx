import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("Error Boundary Caught:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <main className="h-screen flex flex-col items-center justify-center text-center">
                    <h1 className="text-4xl font-bold text-red-600">Something went wrong 😢</h1>
                    <p className="mt-4 text-gray-600">Please refresh the page or try again later.</p>
                </main>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
