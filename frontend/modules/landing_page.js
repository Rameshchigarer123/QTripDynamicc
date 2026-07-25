import config from "../conf/index.js";

async function init() {
  console.log(`${config.backendEndpoint}/cities`);
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();
  console.log(cities);

  if(!cities){
    return;
  }

  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });
}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  try{
    const response=await fetch(`${config.backendEndpoint}/cities`);
    const data=await response.json();
    return data;
  }catch(e){
    console.error(e);
    return null;
  }
}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // TODO: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM
  const container=document.getElementById("data");
  const col=document.createElement("div");
  const card=document.createElement("div")

  col.className = "col-lg-3 col-md-6 col-12";
  card.className="card h-100"
  card.innerHTML=`
  <a href="pages/adventures/?city=${id}" id="${id}">
  <img src="${image}" class="card-img-top" alt="${city}">
  <div class="card-body">
    <h5 class="card-title">${city}</h5>
    <p class="card-text">${description}</p>
  </div>
</a>
`;
col.appendChild(card);
container.appendChild(col);
}

export { init, fetchCities, addCityToDOM };
