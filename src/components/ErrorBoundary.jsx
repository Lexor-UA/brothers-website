import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050814] text-[#FBF8F0] flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center mb-4">
            <span className="text-2xl text-[#D4AF37]">✦</span>
          </div>
          <h2 className="text-2xl font-cinzel text-[#D4AF37] mb-2 font-bold tracking-wider">
            BROTHERS SYNDICATE
          </h2>
          <p className="text-sm text-[#A6A295] mb-6 max-w-md font-sans">
            Виникла тимчасова помилка при відображенні сторінки. Спробуйте оновити.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#A9833F] text-[#050814] font-bold text-xs uppercase tracking-widest font-cinzel shadow-lg hover:brightness-110 transition-all cursor-pointer"
          >
            Оновити сторінку
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
