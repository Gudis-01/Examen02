import Derecha from "../components/derecha"
import Layout from "../components/layout"
import About from "./about"
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';

import { useState, useEffect } from "react";
import { CardActionArea } from "@mui/material";
import { Link } from "react-router";

function Home() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        // CORRECCIÓN: usar setCoins en lugar de setCryptoData
        setCoins(data);
        setError(null);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setError('Error al cargar los datos de criptomonedas');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // CORRECCIÓN: Mostrar estados de carga y error
  if (loading) {
    return <div>Cargando datos de criptomonedas...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container
          spacing={2}
        >
          {/* CORRECCIÓN: Cambiar "coins" por "coin" en el map y arreglar Grid */}
          {coins.map((coin) => (
            <Grid size={3} key={coin.id}>
              <Card >
                <CardActionArea sx={{ display: 'flex', justifyContent: 'space-between'}}
                
                component={Link}to={"/detail/"+coin.id}
                
                >


                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flex: '1 0 auto' }}>
                    <Typography component="div" variant="h5">
                      {coin.name}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      component="div"
                      sx={{ color: 'text.secondary' }}
                    >
                      {coin.symbol.toUpperCase()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Precio: ${coin.current_price}
                    </Typography>
                  </CardContent>
                </Box>
                <CardMedia
                  component="img"
                  sx={{ width: 151 }}
                  image={coin.image}
                  alt={`${coin.name} logo`}
                />
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default Home;