import { useState, useEffect } from 'react';
import { Routes, Route } from "react-router";
import Home from './pages/home';
import About from './pages/about';
import Layout from './components/layout';
import Derecha from './components/derecha';

function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar datos al montar
  useEffect(() => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setCoins(data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError('Error al cargar datos');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleOrdenAsc = () => {
    const sorted = [...coins].sort((a, b) => a.current_price - b.current_price);
    setCoins(sorted);
  };

  const handleOrdenDesc = () => {
    const sorted = [...coins].sort((a, b) => b.current_price - a.current_price);
    setCoins(sorted);
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <>
      <Layout />
      <Home coins={coins} />
      <Derecha onOrdenAsc={handleOrdenAsc} onOrdenDesc={handleOrdenDesc} />
    </>
  );
}

export default App;