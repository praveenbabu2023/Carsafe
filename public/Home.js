let currentVIN = null;

function changeSearchType() {
    if (document.getElementById('vinSearch').checked) {
        document.getElementById('vinForm').style.display = 'block';
        document.getElementById('vehicleForm').style.display = 'none';
    } else {
        document.getElementById('vinForm').style.display = 'none';
        document.getElementById('vehicleForm').style.display = 'block';
    }
}

document.getElementById('vinSearch').addEventListener('change', changeSearchType);
document.getElementById('vehicleSearch').addEventListener('change', changeSearchType);

async function searchVIN(event) {
    event.preventDefault();

    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').style.display = 'none';
    document.getElementById('saveVehicle').style.display = 'none';

    const vin = document.getElementById('vin').value;

    const response = await fetch('/vin', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            vin: vin
        })
    });

    const data = await response.json();
    data.Results.sort((a, b) => a.MakeName.localeCompare(b.MakeName));
    const vehicle = data.Results[0];
    currentVIN = vehicle.VIN;

    document.getElementById('resultMake').innerHTML = vehicle.Make;
    document.getElementById('resultModel').innerHTML = vehicle.Model;
    document.getElementById('resultYear').innerHTML = vehicle.ModelYear;
    document.getElementById('resultBody').innerHTML = vehicle.BodyClass;
    await getRecalls(vehicle.Make, vehicle.Model, vehicle.ModelYear);

    document.getElementById('loading').style.display = 'none';
    document.getElementById('results').style.display = 'flex';
    document.getElementById('saveVehicle').style.display = 'block';
}

document.getElementById('vinForm').addEventListener('submit', searchVIN);

async function getRecalls(make, model, year) {
    const response = await fetch('/recalls', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            make: make,
            model: model,
            year: year
        })
    });

    const data = await response.json();

    document.getElementById('recallResults').innerHTML = '';

    for (let i = 0; i < data.results.length; i++) {
        const recall = data.results[i];

        document.getElementById('recallResults').innerHTML +=
            `<tr>
                <td>${recall.NHTSACampaignNumber}</td>
                <td>${recall.Summary}</td>
                <td>${recall.ReportReceivedDate}</td>
            </tr>`;
    }
}

async function getMakes() {
    const response = await fetch('/makes');
    const data = await response.json();

    data.Results.sort((a, b) => a.MakeName.localeCompare(b.MakeName));

    document.getElementById('make').innerHTML =
        '<option value="">Select Make</option>';

    for (let i = 0; i < data.Results.length; i++) {
        const make = data.Results[i];

        document.getElementById('make').innerHTML +=
            `<option value="${make.MakeName}">${make.MakeName}</option>`;
    }
}

window.addEventListener('load', function() {
    const params = new URLSearchParams(window.location.search);

    if (!params.get('year') || !params.get('make') || !params.get('model') || params.get('vin')) {
        getMakes();
    }
});

async function getModels() {
    const year = document.getElementById('year').value;
    const make = document.getElementById('make').value;

    document.getElementById('model').innerHTML =
        '<option value="">Select Model</option>';

    if (year === '' || make === '') {
        return;
    }

    const response = await fetch('/models', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            make: make,
            year: year
        })
    });

    const data = await response.json();

    for (let i = 0; i < data.Results.length; i++) {
        const model = data.Results[i];

        document.getElementById('model').innerHTML +=
            `<option value="${model.Model_Name}">${model.Model_Name}</option>`;
    }
}

document.getElementById('year').addEventListener('change', getModels);
document.getElementById('make').addEventListener('change', getModels);

async function searchVehicle(event) {
    event.preventDefault();

    currentVIN = null;

    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').style.display = 'none';
    document.getElementById('saveVehicle').style.display = 'none';

    const year = document.getElementById('year').value;
    const make = document.getElementById('make').value;
    const model = document.getElementById('model').value;

    document.getElementById('resultMake').innerHTML = make;
    document.getElementById('resultModel').innerHTML = model;
    document.getElementById('resultYear').innerHTML = year;
    document.getElementById('resultBody').innerHTML = 'Not Available';

    await getRecalls(make, model, year);

    document.getElementById('loading').style.display = 'none';
    document.getElementById('results').style.display = 'flex';
    document.getElementById('saveVehicle').style.display = 'block';
}

document.getElementById('vehicleForm').addEventListener('submit', searchVehicle);

async function saveVehicle() {
    const make = document.getElementById('resultMake').innerHTML;
    const model = document.getElementById('resultModel').innerHTML;
    const year = document.getElementById('resultYear').innerHTML;

    if (make === '-') {
        alert('Please search for a vehicle first.');
        return;
    }

    const response = await fetch('/vehicle', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            vin: currentVIN,
            year: year,
            make: make,
            model: model
        })
    });

    if (response.ok) {
        alert('Vehicle saved successfully!');
    } else {
        alert('Unable to save vehicle.');
    }
}

document.getElementById('saveVehicle').addEventListener('click', saveVehicle);

async function loadSavedVehicle() {
    const params = new URLSearchParams(window.location.search);

    const vin = params.get('vin');
    const year = params.get('year');
    const make = params.get('make');
    const model = params.get('model');

    if (vin) {
        document.getElementById('vinSearch').checked = true;
        changeSearchType();

        document.getElementById('vin').value = vin;
        document.getElementById('vinForm').requestSubmit();
    } else if (year && make && model) {
        document.getElementById('vehicleSearch').checked = true;
        changeSearchType();

        document.getElementById('year').value = year;

        await getMakes();
        document.getElementById('make').value = make;

        await getModels();
        document.getElementById('model').value = model;

        document.getElementById('vehicleForm').requestSubmit();
    }
}

window.addEventListener('load', loadSavedVehicle);

tippy('#vin', {
    content: 'Enter your 17-character VIN.'
});

tippy('#year', {
    content: 'Enter the model year of your vehicle.'
});

tippy('#make', {
    content: 'Select your vehicle manufacturer.'
});

tippy('#model', {
    content: 'Select your vehicle model.'
});

tippy('#saveVehicle', {
    content: 'Save this vehicle for later.'
});