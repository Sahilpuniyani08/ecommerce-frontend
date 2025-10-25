import { Provider } from 'react-redux';
import './App.css';
import Container from "./components/Container";
import AppRoutes from './constants/routes';
import store from './store/store';
import { Toaster } from 'react-hot-toast';


function App() {
  return (
    <Provider store={store}>
      <Container className="text-black h-screen">
        <Toaster />
        <AppRoutes />
      </Container>
    </Provider>
  );
}

export default App;
