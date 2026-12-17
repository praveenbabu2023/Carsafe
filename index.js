const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
    res.sendFile('public/Home.html', { root: __dirname });
});

app.get('/vehicles', async (req, res) => {
  console.log('Attempting to get all Vehicles');

  const { data, error } = await supabase.from('vehicles').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/vehicle', async (req, res) => {
  console.log('Attempting to add Vehicle');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const vin = req.body.vin;
  const year = req.body.year;
  const make = req.body.make;
  const model = req.body.model;

  const { data, error } = await supabase
    .from('vehicles')
    .insert([
      {
        vin: vin,
        year: year,
        make: make,
        model: model,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/vin', async (req, res) => {
  const vin = req.body.vin;

  const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`);
  const data = await response.json();

  res.json(data);
});

app.get('/makes', async (req, res) => {
  const response = await fetch('https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json');
  const data = await response.json();

  res.json(data);
});

app.post('/models', async (req, res) => {
  const make = req.body.make;
  const year = req.body.year;

  const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${make}/modelyear/${year}?format=json`);
  const data = await response.json();

  res.json(data);
});

app.post('/recalls', async (req, res) => {
  const make = req.body.make;
  const model = req.body.model;
  const year = req.body.year;

  const response = await fetch(`https://api.nhtsa.gov/recalls/recallsByVehicle?make=${make}&model=${model}&modelYear=${year}`);
  const data = await response.json();

  res.json(data);
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});