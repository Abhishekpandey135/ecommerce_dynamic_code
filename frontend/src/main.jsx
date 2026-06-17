import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import App from './App';
import AppBootstrap from './components/common/AppBootstrap';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <BrowserRouter>
          <AppBootstrap>
            <App />
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: '#3D2C22',
                  color: '#F8F2EB',
                  fontFamily: 'Poppins, sans-serif',
                },
              }}
            />
          </AppBootstrap>
        </BrowserRouter>
      </HelmetProvider>
    </Provider>
  </React.StrictMode>
);
