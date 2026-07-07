// import RegistrationForm from "./RegistrationForm";

// function App() {
//   return (
//     <div>
//       <RegistrationForm />
//     </div>
//   );
// }

// export default App;
// 
 import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './Routes';
import './assets/styles.css';

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  ); 
}

export default App;
