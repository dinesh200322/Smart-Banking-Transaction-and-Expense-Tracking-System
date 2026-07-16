import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BankProvider } from './context/BankContext';
import AppRoutes from './routes/AppRoutes';

// Import CSS Files in correct order (Variables first, then Global, then modules)
import './styles/variables.css';
import './styles/global.css';
import './styles/forms.css';
import './styles/cards.css';
import './styles/tables.css';
import './styles/auth.css';
import './styles/layout.css';
import './styles/navbar.css';
import './styles/sidebar.css';
import './styles/dashboard.css';
import './styles/footer.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <BankProvider>
          <AppRoutes />
        </BankProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
