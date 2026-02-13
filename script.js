// ===============================
// NAVIGATION FUNCTIONS
// ===============================

function goToPlanets() {
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;
    const age = document.getElementById("age").value;

    if (!weight || !height || !age || weight <= 0 || height <= 0 || age <= 0) {
        alert("⚠ Please enter valid positive numbers!");
        return;
    }

    localStorage.setItem("weight", weight);
    localStorage.setItem("height", height);
    localStorage.setItem("age", age);

    window.location.href = "planets.html";
}

function goBack() {
    window.location.href = "index.html";
}

// ===============================
// PLANETS PAGE LOGIC
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const resultsDiv = document.getElementById("results");
    if (!resultsDiv) return;

    const weight = parseFloat(localStorage.getItem("weight"));
    const height = parseFloat(localStorage.getItem("height"));
    const age = parseFloat(localStorage.getItem("age"));

    if (!weight || !height || !age) {
        resultsDiv.innerHTML = "<h2>Please enter your details first 🚀</h2>";
        return;
    }

    const planets = [
        {
            name: "Mercury",
            gravity: 0.38,
            fact: "A year here lasts just 88 Earth days!",
            img: "https://images-assets.nasa.gov/image/PIA16853/PIA16853~orig.jpg"
        },
        {
            name: "Venus",
            gravity: 0.90,
            fact: "It spins backwards compared to Earth!",
            img: "https://images-assets.nasa.gov/image/PIA00271/PIA00271~orig.jpg"
        },
        {
            name: "Mars",
            gravity: 0.38,
            fact: "Olympus Mons is the tallest volcano in the solar system!",
            img: "https://images-assets.nasa.gov/image/PIA00407/PIA00407~orig.jpg"
        },
        {
            name: "Jupiter",
            gravity: 2.34,
            fact: "The Great Red Spot is a 400-year-old storm!",
            img: "https://images-assets.nasa.gov/image/PIA02879/PIA02879~orig.jpg"
        },
        {
            name: "Saturn",
            gravity: 1.06,
            fact: "It could float in water because it's less dense!",
            img: "https://images-assets.nasa.gov/image/PIA01364/PIA01364~orig.jpg"
        },
        {
            name: "Uranus",
            gravity: 0.92,
            fact: "It rotates on its side!",
            img: "https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg"
        },
        {
            name: "Neptune",
            gravity: 1.19,
            fact: "It has the fastest winds in the solar system!",
            img: "https://images-assets.nasa.gov/image/PIA01492/PIA01492~orig.jpg"
        },
        {
            name: "Moon",
            gravity: 0.16,
            fact: "Neil Armstrong walked here in 1969!",
            img: "https://images-assets.nasa.gov/image/PIA00405/PIA00405~orig.jpg"
        }
    ];

    planets.forEach(planet => {

        const newWeight = (weight * planet.gravity).toFixed(2);
        const jumpHeight = ((height / 100) / planet.gravity).toFixed(2);
        const newAge = (age * (1 + planet.gravity / 100)).toFixed(2);

        const card = document.createElement("div");
        card.classList.add("planet-card");

        card.innerHTML = `
            <img src="${planet.img}" class="planet-img" alt="${planet.name}">
            <h3>${planet.name}</h3>
            <p><strong>Weight:</strong> ${newWeight} kg</p>
            <p><strong>Jump Height:</strong> ${jumpHeight} m</p>
            <p><strong>Age:</strong> ${newAge} yrs</p>
            <p class="funFact">✨ ${planet.fact}</p>
        `;

        resultsDiv.appendChild(card);
    });

});
