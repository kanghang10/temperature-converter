const celsiusAmount = document.getElementById('celsius');
const fahrenheitAmount = document.getElementById('fahrenheit');
const kelvinAmount = document.getElementById('kelvin');


celsiusAmount.addEventListener('keydown', (event) => {
    const celsius = Number(celsiusAmount.value);
    if(event.key === 'Enter') {
        fahrenheitAmount.value = ((celsius * 9 / 5) + 32).toFixed(2);
        kelvinAmount.value = (celsius + 273.15).toFixed(2);
    }
})

fahrenheitAmount.addEventListener('keydown', (event) => {
    const fahrenheit = Number(fahrenheitAmount.value);
    if(event.key === 'Enter') {
        celsiusAmount.value = ((fahrenheit - 32) * 5 / 9).toFixed(2);
        kelvinAmount.value = ((fahrenheit - 32) * 5 / 9 + 273.15).toFixed(2);
    }
})


kelvinAmount.addEventListener('keydown', (event) => {
    const kelvin = Number(kelvinAmount.value);
    if(event.key === 'Enter') {
        celsiusAmount.value = (kelvin - 273.15).toFixed(2);
        fahrenheitAmount.value = ((kelvin - 273.15) * 9 / 5 + 32).toFixed(2);
    }
})