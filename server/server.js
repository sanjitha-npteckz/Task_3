
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;
app.use(cors());
app.use(express.json()); 
const dummyStockData = [
  {
    symbol: "IBM",
    date: "2025-10-10",
    open_price: 140.0,
    high_price: 142.5,
    low_price: 139.0,
    close_price: 141.2
  },
  {
    symbol: "IBM",
    date: "2025-10-09",
    open_price: 139.5,
    high_price: 141.3,
    low_price: 138.7,
    close_price: 140.7
  },
  {
    symbol: "IBM",
    date: "2025-10-08",
    open_price: 138.3,
    high_price: 140.2,
    low_price: 138.0,
    close_price: 139.8
  },
  {
    symbol: "IBM",
    date: "2025-10-07",
    open_price: 137.8,
    high_price: 139.6,
    low_price: 137.0,
    close_price: 138.9
  },
  {
    symbol: "IBM",
    date: "2025-10-06",
    open_price: 136.9,
    high_price: 138.2,
    low_price: 136.2,
    close_price: 137.4
  },
  {
    symbol: "IBM",
    date: "2025-10-05",
    open_price: 135.7,
    high_price: 137.0,
    low_price: 135.2,
    close_price: 136.3
  }
];

app.get('/', (req, res) => {
  res.send('Stock Dashboard API is running!');
});


app.get('/api/fetch-stock-data', (req, res) => {
  res.json({ message: 'Fake stock data fetch successful (dummy endpoint)' });
});


app.get('/api/stocks', (req, res) => {
  res.json(dummyStockData);
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Now,starting the serverr
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
