// The forecast today is 293 Kelvin.
const kelvin = 293;

// Convert Kelvin to Celsius by subtracting 273.
const celsius = kelvin - 273;

// Convert Celsius to Fahrenheit.
let fahrenheit = celsius * (9 / 5) + 32;

// Round down the Fahrenheit temperature.
fahrenheit = Math.floor(fahrenheit);

// Display the temperature in Fahrenheit.
console.log(`The temperature is ${fahrenheit} degrees Fahrenheit.`);

// Extra Practice:
// Convert Celsius to Newton.
let newton = celsius * (33 / 100);

// Round down the Newton temperature.
newton = Math.floor(newton);

// Display the temperature in Newton.
console.log(`The temperature is ${newton} degrees Newton.`);