// WRITE YOUR JS CODE HERE
var launches = document.getElementById("launches");
var todayInSpace = document.getElementById("today-in-space");
var planets = document.getElementById("planets");
var loadBtn = document.getElementById("load-date-btn");
var dateInput = document.getElementById("apod-date-input");
var dateDisplay = document.querySelector(".date-input-wrapper span");
var loading = document.getElementById("apod-loading");
var imageApod = document.getElementById("apod-image");
var todayBtn = document.getElementById("today-apod-btn");
var currentPhotoUrl = "";
var links = document.querySelectorAll("#sidebar nav a");
var difference;

function displayLaunches() {
  launches.classList.remove("hidden");
  todayInSpace.classList.add("hidden");
  planets.classList.add("hidden");
  for (let i = 0; i < links.length; i++) {
    links[i].classList.add("text-slate-300", "hover:bg-slate-800");
    links[i].classList.remove("bg-blue-500/10", "text-blue-400");
  }
  links[1].classList.add("bg-blue-500/10", "text-blue-400");
  links[1].classList.remove("text-slate-300", "hover:bg-slate-800");
}

function displaySpace() {
  launches.classList.add("hidden");
  todayInSpace.classList.remove("hidden");
  planets.classList.add("hidden");
  for (let i = 0; i < links.length; i++) {
    links[i].classList.add("text-slate-300", "hover:bg-slate-800");
    links[i].classList.remove("bg-blue-500/10", "text-blue-400");
  }
  links[0].classList.add("bg-blue-500/10", "text-blue-400");
  links[0].classList.remove("text-slate-300", "hover:bg-slate-800");
}

function displayPlanets() {
  launches.classList.add("hidden");
  todayInSpace.classList.add("hidden");
  planets.classList.remove("hidden");
  for (let i = 0; i < links.length; i++) {
    links[i].classList.add("text-slate-300", "hover:bg-slate-800");
    links[i].classList.remove("bg-blue-500/10", "text-blue-400");
  }
  links[2].classList.add("bg-blue-500/10", "text-blue-400");
  links[2].classList.remove("text-slate-300", "hover:bg-slate-800");
}
dateInput.addEventListener("change", function () {
  dateDisplay.innerHTML = this.value;
});

loadBtn.addEventListener("click", function () {
  loading.classList.remove("hidden");
  imageApod.classList.add("hidden");

  getData(dateInput.value);
});
todayBtn.addEventListener("click", function () {
  getData("");
});
getData();

async function getData(term = "") {
  loading.classList.remove("hidden");
  imageApod.classList.add("hidden");

  var dataNasa = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=PkqKsivHhCkdqpQdB4seEVWNAFUzhmvPCB2sbhX1&date=${term}`
  );

  try {
    var data = await dataNasa.json();

    loading.classList.add("hidden");
    imageApod.classList.remove("hidden");

    currentPhotoUrl = data.url;
    document.getElementById(
      "apod-date"
    ).innerHTML = `Astronomy Picture of the Day -  ${data.date}`;
    dateDisplay.innerHTML = `${data.date}`;
    document.getElementById("apod-image").src = `${data.hdurl}`;
    document.getElementById("apod-title").innerHTML = `${data.title}`;
    document.getElementById(
      "apod-date-detail"
    ).innerHTML = `<i class="far fa-calendar mr-2"></i> ${data.date}`;
    document.getElementById(
      "apod-explanation"
    ).innerHTML = `${data.explanation}`;
    document.getElementById(
      "apod-copyright"
    ).innerHTML = ` &copy; Copyright:  ${data.copyright}`;
    document.getElementById("apod-date-info").innerHTML = `${data.date}`;
    document.getElementById("apod-media-type").innerHTML = `${data.media_type}`;
  } catch (error) {
    console.log(error);
    loading.classList.add("hidden");
  }
}
function photoUrl() {
  window.open(currentPhotoUrl, "_blank");
}

async function firstLaunchedShip() {
  try {
    var launch = await fetch(
      `https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`
    );

    var data = await launch.json();

    var nowData = new Date().getHours();

    var launchTime = new Date(data.results[0].net).getHours();
    difference = Math.ceil((launchTime - nowData) / 23);

    console.log(data.results);
    var gridCartona = ``;

    var cartona = `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${data.results[0].status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                        ${data.results[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${
                          data.results[0].launch_service_provider.name
                        }</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${
                          data.results[0].rocket.configuration.name
                        }</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${Math.floor(
                          difference
                        )}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${
                          data.results[0].net.split("T")[0]
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${
                          data.results[0].net.split("T")[1]
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${
                          data.results[0].pad.location.name
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${
                          data.results[0].pad.country.name
                        }</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                   ${data.results[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                   <img src=" ${
                     data.results[0].image.image_url
                   }" class="w-full block h-full object-cover min-h-[400px]">
                     
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;
    for (let i = 1; i < data.results.length; i++) {
      gridCartona += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
              
                  ${
                    data.results[i].image?.image_url
                      ? `<img src="${data.results[i].image.image_url}" class="w-full block h-full object-cover" alt="">`
                      : `<img src="./assets/images/launch-placeholder.png" class="w-full block h-full object-cover" alt="">`
                  }
                     
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                  ${data.results[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                     ${data.results[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${data.results[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      data.results[i].net.split("T")[0]
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      data.results[0].net.split("T")[1]
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      data.results[i].rocket.configuration.name
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      data.results[i].pad.location.name
                    }</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
    }

    document.getElementById("featured-launch").innerHTML = cartona;
    document.getElementById("launches-grid").innerHTML = gridCartona;
  } catch (error) {
    console.log(error);
  }
}

firstLaunchedShip();

//planets data
async function planetsFetching() {
  try {
    var planets = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );
    var planetData = await planets.json();
    var cartona = ``;
    var tableCartona = ``;
    console.log(planetData.bodies);
    for (let i = 0; i < planetData.bodies.length; i++) {
      var distanceAU = planetData.bodies[i].semimajorAxis / 149597870.7;
      cartona += ` <div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="mercury"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${planetData.bodies[i].image}"
                  alt="Mercury"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${
                planetData.bodies[i].englishName
              }</h4>
              <p class="text-xs text-slate-400 text-center">${distanceAU.toFixed(
                2
              )} AU</p>
            </div>`;

      tableCartona += `<tr class="hover:bg-slate-800/30 transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color: #eab308"
                          ></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${planetData.bodies[i].englishName}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                       ${distanceAU.toFixed(2)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${planetData.bodies[i].meanRadius * 2}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                      ${(
                        (planetData.bodies[i].mass.massValue *
                          Math.pow(
                            10,
                            planetData.bodies[i].mass.massExponent
                          )) /
                        5.972e24
                      ).toFixed(3)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                       ${planetData.bodies[i].sideralOrbit} days
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${
                          planetData.bodies[i].moons
                            ? planetData.bodies[i].moons.length
                            : 0
                        }
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                          class="px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200"
                          >${planetData.bodies[i].type}</span
                        >
                      </td>
                    </tr>`;
    }

    document.getElementById("planet-comparison-tbody").innerHTML = tableCartona;

    document.getElementById("planets-grid").innerHTML = cartona;
    function showPlanet(i) {
      var planet = planetData.bodies[i];

      document.getElementById("planet-detail-image").src = `${planet.image}`;
      document.getElementById(
        "planet-detail-name"
      ).innerHTML = `${planet.englishName}`;
      document.getElementById(
        "planet-detail-description"
      ).innerHTML = `${planet.description}`;
      document.getElementById(
        "planet-distance"
      ).innerHTML = `${planet.semimajorAxis} Km`;
      document.getElementById(
        "planet-radius"
      ).innerHTML = `${planet.meanRadius} Km`;
      document.getElementById(
        "planet-mass"
      ).innerHTML = `${planet.mass.massValue}× 10²⁴ kg `;
      document.getElementById(
        "planet-density"
      ).innerHTML = `${planet.density} g/cm³`;
      document.getElementById(
        "planet-orbital-period"
      ).innerHTML = `${planet.sideralOrbit} days`;
      document.getElementById(
        "planet-rotation"
      ).innerHTML = `${planet.sideralRotation} hours`;
      document.getElementById("planet-moons").innerHTML = `${
        planet.moons ? planet.moons.length : 0
      }`;
      document.getElementById(
        "planet-gravity"
      ).innerHTML = `${planet.gravity}  m/s²`;
      document.getElementById("planet-discoverer").innerHTML = `${
        planet.discoveredBy ? planet.discoveredBy : "Known since antiquity"
      }`;
      document.getElementById("planet-discovery-date").innerHTML = `${
        planet.discoveryDate ? planet.discoveryDate : "Ancient"
      }`;
      document.getElementById(
        "planet-body-type"
      ).innerHTML = `${planet.bodyType}`;
      document.getElementById(
        "planet-volume"
      ).innerHTML = `${planet.vol.volValue} × 10^13 km³`;

      document.getElementById(
        "planet-facts"
      ).innerHTML = `    <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass: ${planet.mass.massValue}× 10²⁴ kg</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface gravity:${planet.gravity}  m/s²</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density: ${planet.density} g/cm³</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axial tilt:${planet.axialTilt}°</span
                    >
                  </li>`;
      document.getElementById(
        "planet-perihelion"
      ).innerHTML = `${planet.perihelion} km`;
      document.getElementById(
        "planet-aphelion"
      ).innerHTML = `${planet.aphelion} km`;
      document.getElementById(
        "planet-eccentricity"
      ).innerHTML = `${planet.eccentricity}`;
      document.getElementById(
        "planet-inclination"
      ).innerHTML = `${planet.inclination} °`;
      document.getElementById(
        "planet-axial-tilt"
      ).innerHTML = `${planet.axialTilt}°`;
      document.getElementById("planet-temp").innerHTML = `${(
        planet.avgTemp - 273.15
      ).toFixed(2)}°C`;
      document.getElementById("planet-escape").innerHTML = `${
        planet.escape / 1000
      } km/s`;
    }
    showPlanet(6);
    //

    var planetCards = document.querySelectorAll("#planets-grid .planet-card");
    for (let i = 0; i < planetCards.length; i++) {
      planetCards[i].addEventListener("click", function (e) {
        showPlanet(i);
      });
    }
  } catch (error) {
    console.log(error);
  }
}
planetsFetching();

function showPlanetDetails() {
  const planet = planetData.bodies[6];

  document.getElementById("planet-detail-image").src = planet.image;
  document.getElementById("planet-detail-name").innerHTML = planet.englishName;
  document.getElementById("planet-detail-description").innerHTML =
    planet.description;
  document.getElementById(
    "planet-distance"
  ).innerHTML = `${planet.semimajorAxis} Km`;
  document.getElementById(
    "planet-radius"
  ).innerHTML = `${planet.meanRadius} Km`;
  document.getElementById(
    "planet-mass"
  ).innerHTML = `${planet.mass.massValue}× 10²⁴ kg`;
  document.getElementById(
    "planet-density"
  ).innerHTML = `${planet.density} g/cm³`;
  document.getElementById(
    "planet-orbital-period"
  ).innerHTML = `${planet.sideralOrbit} days`;
  document.getElementById(
    "planet-rotation"
  ).innerHTML = `${planet.sideralRotation} hours`;
  document.getElementById("planet-moons").innerHTML = planet.moons
    ? planet.moons.length
    : 0;
  document.getElementById(
    "planet-gravity"
  ).innerHTML = `${planet.gravity} m/s²`;
  document.getElementById("planet-discoverer").innerHTML =
    planet.discoveredBy || "Known since antiquity";
  document.getElementById("planet-discovery-date").innerHTML =
    planet.discoveryDate || "Ancient";
  document.getElementById("planet-body-type").innerHTML = planet.bodyType;
  document.getElementById(
    "planet-volume"
  ).innerHTML = `${planet.vol.volValue} × 10^13 km³`;
  document.getElementById("planet-temp").innerHTML = `${(
    planet.avgTemp - 273.15
  ).toFixed(2)}°C`;
  document.getElementById("planet-escape").innerHTML = `${(
    planet.escape / 1000
  ).toFixed(2)} km/s`;
  document.getElementById(
    "planet-perihelion"
  ).innerHTML = `${planet.perihelion} km`;
  document.getElementById(
    "planet-aphelion"
  ).innerHTML = `${planet.aphelion} km`;
  document.getElementById("planet-eccentricity").innerHTML =
    planet.eccentricity;
  document.getElementById(
    "planet-inclination"
  ).innerHTML = `${planet.inclination} °`;
  document.getElementById(
    "planet-axial-tilt"
  ).innerHTML = `${planet.axialTilt}°`;
}
