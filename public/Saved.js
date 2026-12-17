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

        document.getElementById('savedVehicles').innerHTML +=
            `<tr>
                <td>${vehicle.vin === null ? 'No VIN, Generic Search' : vehicle.vin}</td>
                <td>${vehicle.year}</td>
                <td>${vehicle.make}</td>
                <td>${vehicle.model}</td>
                <td><a href="Home.html?${params}">View Vehicle</a></td>
                        </tr>`;
    }

    new DataTable('#vehicleTable');
}

window.addEventListener('load', getVehicles);