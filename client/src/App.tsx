import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-primary mb-4">
              PupsPlay
            </h1>
            <p className="text-muted-foreground">
              Welcome to PupsPlay! The project structure is set up and ready for development.
            </p>
            <div className="mt-8 p-6 bg-card rounded-lg border">
              <h2 className="text-2xl font-semibold mb-2">Next Steps:</h2>
              <ul className="list-disc list-inside space-y-2 text-card-foreground">
                <li>Start PostgreSQL: <code className="bg-muted px-2 py-1 rounded">docker-compose up -d</code></li>
                <li>Install dependencies: <code className="bg-muted px-2 py-1 rounded">cd server && bun install</code> and <code className="bg-muted px-2 py-1 rounded">cd client && npm install</code></li>
                <li>Create .env files from .env.example</li>
                <li>Run database migrations (Phase 2)</li>
                <li>Start development servers</li>
              </ul>
            </div>
          </div>
        </div>
      </Router>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

export default App;
