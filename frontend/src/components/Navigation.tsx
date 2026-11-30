// Presentation Layer
// Single Responsibility Principle (SRP):
// Handle navigation between application views.

// Type Safety: define the supported views.
export type AppView = 'chat' | 'dashboard';

// Define the component input.
interface NavigationProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
}

export default function Navigation({
  activeView,
  onViewChange
}: NavigationProps) {
  return (
    <nav className="app-navigation">
      <button
        type="button"
        className={activeView === 'chat' ? 'active' : ''}
        aria-pressed={activeView === 'chat'}
        onClick={() => onViewChange('chat')}
      >
        Customer Chat
      </button>

      <button
        type="button"
        className={activeView === 'dashboard' ? 'active' : ''}
        aria-pressed={activeView === 'dashboard'}
        onClick={() => onViewChange('dashboard')}
      >
        Enterprise Dashboard
      </button>
    </nav>
  );
}