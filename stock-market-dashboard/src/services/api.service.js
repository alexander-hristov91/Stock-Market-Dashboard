const request = require('request');

// Replace with your own API key from Alpha Vantage
const apiKey = 'QUA57E5K3LDUXO1A'; 
const symbol = 'AAPL'; // Change this to the stock ticker you want
const interval = '5min'; // Interval can be 1min, 5min, 15min, 30min, or 60min

const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=${interval}&apikey=${apiKey}`;

request.get({
    url: url,
    json: true,
    headers: {'User-Agent': 'request'}
  }, (err, res, data) => {
    if (err) {
      console.log('Error:', err);
    } else if (res.statusCode !== 200) {
      console.log('Status:', res.statusCode);
    } else {
      // data is successfully parsed as a JSON object:
      console.log(data);
    }
});
