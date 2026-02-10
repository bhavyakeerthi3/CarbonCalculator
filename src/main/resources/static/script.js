document.getElementById('footprintForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const electricity = parseFloat(document.getElementById('electricity').value) || 0;
    const petrol = parseFloat(document.getElementById('petrol').value) || 0;
    const gas = parseFloat(document.getElementById('gas').value) || 0;
    const waste = parseFloat(document.getElementById('waste').value) || 0;

    // Emission Factors (Approximate kg CO2e per unit)
    // Values vary by region, these are typical averages
    const factors = {
        electricity: 0.45,   // per kWh
        petrol: 2.31,        // per Liter
        gas: 2.02,           // per m³
        waste: 0.52          // per kg
    };

    const emissions = {
        electricity: electricity * factors.electricity,
        petrol: petrol * factors.petrol,
        gas: gas * factors.gas,
        waste: waste * factors.waste
    };

    const totalEmissions = Object.values(emissions).reduce((a, b) => a + b, 0);

    displayResult(totalEmissions);
});

function displayResult(total) {
    const resultCard = document.getElementById('resultCard');
    const totalSpan = document.getElementById('totalEmissions');
    const comparisonText = document.getElementById('comparisonText');

    // Count up animation
    let current = 0;
    const duration = 1000;
    const start = performance.now();

    resultCard.classList.remove('hidden');

    function update(time) {
        const progress = Math.min((time - start) / duration, 1);
        const value = progress * total;
        totalSpan.innerText = value.toFixed(2);

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            totalSpan.innerText = total.toFixed(2);
        }
    }

    requestAnimationFrame(update);

    // Contextual comparison
    // One mature tree absorbs ~21kg CO2 per year, so ~1.75kg per month
    const trees = (total / 1.75).toFixed(1);
    comparisonText.innerText = `That's roughly equivalent to the monthly carbon absorption of ${trees} mature trees.`;
}

document.getElementById('resetBtn').addEventListener('click', function () {
    document.getElementById('footprintForm').reset();
    const resultCard = document.getElementById('resultCard');
    resultCard.classList.add('hidden');
});
