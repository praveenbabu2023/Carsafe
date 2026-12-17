async function getVehicles() {
    const response = await fetch('/vehicles');
    const data = await response.json();

    for (let i = 0; i < data.length; i++) {
        const vehicle = data[i];

        const params = new URLSearchParams({
            vin: vehicle.vin === null ? '' : vehicle.vin,
            year: vehicle.year,
            make: vehicle.make,
            model: vehicle.model
        });

        const row = document.createElement('tr');

        row.insertCell().textContent = vehicle.vin === null ? 'No VIN, Generic Search' : vehicle.vin;
        row.insertCell().textContent = vehicle.year;
        row.insertCell().textContent = vehicle.make;
        row.insertCell().textContent = vehicle.model;

        const link = document.createElement('a');
        link.href = `Home.html?${params}`;
        link.textContent = 'View Vehicle';

        row.insertCell().appendChild(link);

        document.getElementById('savedVehicles').appendChild(row);
    }

    new DataTable('#vehicleTable');
}

window.addEventListener('load', getVehicles);