import { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import type { Product } from "./types/product.type";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Stack,
} from "@mui/material";

const API_BASE_URL = "http://localhost:3005/api";

const currencyFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

function App() {
  const [storeName, setStoreName] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/store-name`)
      .then((res) => res.json())
      .then((data: { name: string }) => setStoreName(data.name))
      .catch((err) => console.error("Failed to fetch store name:", err));
  }, []);

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data: Product[]) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  const handleAddToWishlist = (productId: number) => {
    fetch(`${API_BASE_URL}/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    })
      .then((res) => res.json())
      .catch((err) => console.error("Failed to add to wishlist:", err));
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="h1">
            {storeName}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container component="main" sx={{ flex: 1, py: 4 }}>
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                variant="outlined"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    aspectRatio: "4 / 3",
                    objectFit: "cover",
                  }}
                />

                <CardContent sx={{ flex: 1 }}>
                  <Stack spacing={1.5}>
                    <Chip
                      label={product.type}
                      size="small"
                      sx={{ alignSelf: "start" }}
                    />

                    <Typography variant="h6" component="h2">
                      {product.name}
                    </Typography>

                    <Typography variant="body1" sx={{ fontWeight: 700 }}>
                      {currencyFormatter.format(product.price)}
                    </Typography>
                  </Stack>
                </CardContent>

                <CardActions sx={{ px: 2, pb: 2 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => handleAddToWishlist(product.id)}
                  >
                    Add to Wishlist
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default App;
