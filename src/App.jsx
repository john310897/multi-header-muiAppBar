import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import AppBarComponent from './components/AppBar';
import CustomAppHeader from './components/CustomAppHeader';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <AppBarComponent position={'fixed'} /> */}
      {/* <AppBarComponent position={'sticky'} /> */}
      <CustomAppHeader />
    </>
  );
}

export default App;
