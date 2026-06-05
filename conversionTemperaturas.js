let temperature;

do {
    temperature = prompt("Insert temperature in °C :");

    temperature = Number(temperature);

    if (isNaN(temperature)) {
        alert("Invalid Input.");
    }

} while(isNaN(temperature));

let fahrenheit = (temperature * 1.8 + 32);
let kelvin = temperature + 273.15;

alert("Conversion to Fahrenheit: " + fahrenheit + " °F\nConversion to Kelvin: " + kelvin + " K ");
