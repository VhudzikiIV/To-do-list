import React from 'react';
import ReactDOM from 'react-dom/client';// ivhea zwithu ca intrnt
import App from './App'; //ina zwuthu zwono bva main app

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);