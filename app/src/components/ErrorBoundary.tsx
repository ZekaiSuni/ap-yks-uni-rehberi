import React from 'react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'Beklenmeyen bir uygulama hatası oluştu.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[AP-YKS Universite Rehberi ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 32, maxWidth: 640, margin: '48px auto', background: '#fff', border: '1px solid #efc2ca', borderRadius: 12 }}>
          <h2 style={{ color: '#a12336', marginTop: 0 }}>Uygulama Hatası Yakalandı</h2>
          <p style={{ fontSize: 14, color: '#444' }}>
            Hata sessizce bastırılmadı. Ayrıntı: <code>{this.state.errorMessage}</code>
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              this.setState({ hasError: false, errorMessage: '' });
              window.location.reload();
            }}
          >
            Uygulamayı Yenile
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
