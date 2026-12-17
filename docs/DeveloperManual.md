# CarSafe Developer Manual

## Installation

Download the project from GitHub. Install Node.js on your computer. Open the project folder in Visual Studio Code. Open the terminal and run `npm install`.

Create a Supabase project with a table called `vehicles`. The table should contain id, created_at, vin, year, make, and model. The VIN can be null.

Create a `.env` file in the project folder. Add the Supabase URL and key using the names `SUPABASE_URL` and `SUPABASE_KEY`. Make sure the server has permission to read and save data. Do not share this file.

## Running the Application

Run `npm start` in the terminal to start the server. Open `http://localhost:3000` in your browser.

CarSafe is also hosted using Vercel. Users can access the deployed website without installing anything.

## Testing

Use Insomnia to test the API endpoints. Make sure each endpoint returns the correct data.

To test the website, search for a vehicle using its VIN. Then search using its year, make, and model. Save a vehicle and check if it appears on the Saved Vehicles page. Test the navigation, table features, and tooltips.

No automated tests have been written. Testing is done
manually using Insomnia and a web browser.

## API Endpoints

### GET /vehicles

Returns all saved vehicles from Supabase.

### POST /vehicle

Saves a vehicle to Supabase. It accepts the VIN, year, make, and model. The VIN can be null.

### POST /vin

Returns vehicle information from the NHTSA API. It accepts a VIN.

### GET /makes

Returns a list of vehicle manufacturers.

### POST /models

Returns vehicle models based on the make and year.

### POST /recalls

Returns vehicle recalls based on the make, model, and year.

## Known Bugs and Limitations

Vehicle information may take time to load. The loading
message may remain visible if an API request fails.
Users cannot remove saved vehicles from the website.
Recall results do not show if a vehicle has been repaired.

Saved vehicles are shared between all users because CarSafe does not currently support individual user accounts.

## Future Development

Future updates could allow users to remove saved vehicles and create accounts. Error handling could be improved. The website could also be improved for mobile devices.
