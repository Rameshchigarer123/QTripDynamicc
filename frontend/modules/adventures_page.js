
import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const params=new URLSearchParams(search)
  return params.get("city");
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  try{
    const response=await fetch(`${config.backendEndpoint}/adventures?city=${city}`);
    const datas=await response.json();
    return datas;
  }catch(e){
    return null;
  }
}


//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  const container = document.getElementById("data");
    adventures.forEach((Element) => {
      const col = document.createElement("div");
      col.className = "col-lg-3 col-md-6 col-12 mb-4";
      const card = document.createElement("div");
      card.className = "activity-card";
      card.innerHTML = `
        <a href="detail/?adventure=${Element.id}" id="${Element.id}">
          <div class="category-banner">
            ${Element.category}
          </div>
          <img src="${Element.image}" alt="${Element.name}" />
          <div class="p-3">
            <h5>${Element.name}</h5>
            <div class="d-flex justify-content-between">
              <p>₹${Element.costPerHead}</p>
              <p>${Element.duration} Hours</p>
            </div>
          </div>
        </a>
      `;
      col.appendChild(card);
      container.appendChild(col);
    });
  }
  
//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  let filterDuration=[]
  for(let i=0;i<list.length;i++){
    if(list[i].duration>=low && list[i].duration<=high){
      filterDuration.push(list[i]);
    } 
  }
  return filterDuration;
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  let filterList=[];
  for(let i=0;i<list.length;i++){
    if(categoryList.includes(list[i].category)){
      filterList.push(list[i]);
    }
  }
  return filterList;
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods


  // Place holder for functionality to work in the Stubs
  if(filters.category.length===0 && filters.duration.length === 0){
    return list;
  }
  if(filters.category.length>0 && filters.duration.length===0){
    return filterByCategory(list,filters.category);
  }
  let duration=filters.duration.split("-");
  let low=parseInt(duration[0]);
  let high=parseInt(duration[1]);
  if(filters.category.length===0 && filters.duration.length>0){
    return filterByDuration(list,low,high);
  }
  let categoryfilter=filterByCategory(list,filters.category);
  return filterByDuration(categoryfilter,low,high);
}

//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage
  localStorage.setItem("filters",JSON.stringify(filters));
  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object


  // Place holder for functionality to work in the Stubs
  let savefile=localStorage.getItem("filters");
  if(savefile===null){
    return null;
  }
  return JSON.parse(savefile);
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  document.getElementById("category-list").textContent = "";
  document.getElementById("duration-select").value = filters.duration;
  for (let i = 0; i < filters.category.length; i++) {
    let pill = document.createElement("div");
    pill.textContent = filters.category[i];
    pill.setAttribute("class", "category-filter");
    document.getElementById("category-list").appendChild(pill);
  }
}
export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
