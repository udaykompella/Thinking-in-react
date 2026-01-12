import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import FilterableProductTable from './components/FilterableProductTable';
import { products } from './Products';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <FilterableProductTable products={products} />
    </>
  );
}

export default App;
