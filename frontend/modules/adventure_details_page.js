import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  // Place holder for functionality to work in the Stubs
  let param=new URLSearchParams(search);
  return param.get("adventure");
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  // Place holder for functionality to work in the Stubs
  try{
    let response=await fetch(`${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`);
    let data=await response.json();
    return data;
  }catch(error){
    return null;
  }
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  document.getElementById("adventure-name").textContent=adventure.name;
  document.getElementById("adventure-subtitle").textContent=adventure.subtitle;
  document.getElementById("adventure-content").textContent=adventure.content;
  let photogallery=document.getElementById("photo-gallery");
  for(let i=0;i<adventure.images.length;i++){
    let imagediv=document.createElement("div");
    let image=document.createElement("img");
    image.src = adventure.images[i];
    image.setAttribute("class", "activity-card-image");
    imagediv.appendChild(image);
    photogallery.appendChild(imagediv);
  }
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  let photoGallery = document.getElementById("photo-gallery");
    photoGallery.innerHTML = `
    <div id="adventure-carousel" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-inner" id="carousel-inner"></div>
      <button class="carousel-control-prev" type="button"
        data-bs-target="#adventure-carousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button"
        data-bs-target="#adventure-carousel" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>
  `;
  let carouselInner=document.getElementById("carousel-inner");
  for (let i = 0; i < images.length; i++) {
    let carouselItem = document.createElement("div");
    if (i === 0) {
      carouselItem.setAttribute("class", "carousel-item active");
    } else {
      carouselItem.setAttribute("class", "carousel-item");
    }
    let image = document.createElement("img");
    image.src = images[i];
    image.setAttribute("class", "d-block w-100");
    carouselItem.appendChild(image);
    carouselInner.appendChild(carouselItem);
  }
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  if(adventure.available){
    document.getElementById("reservation-panel-available").style.display="block";
    document.getElementById("reservation-panel-sold-out").style.display="none";
    document.getElementById("reservation-person-cost").textContent=adventure.costPerHead;
  }else{
    document.getElementById("reservation-panel-available").style.display="none";
    document.getElementById("reservation-panel-sold-out").style.display="block";
  }
}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  let totalCost = adventure.costPerHead*persons;
  document.getElementById("reservation-cost").textContent=totalCost;
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  let form=document.getElementById("myForm");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    let data = {
      name: form.elements["name"].value,
      date: form.elements["date"].value,
      person: form.elements["person"].value,
      adventure: adventure.id,
    };
    try {
      let response = await fetch(`${config.backendEndpoint}/reservations/new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      let result = await response.json();
      if (result.success) {
        alert("Success!");
        window.location.reload();
      } else {
        alert("Failed!");
      }
    } catch (error) {
      alert("Failed!");
    }
  });
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  if(adventure.reserved){
    document.getElementById("reserved-banner").style.display="block";
  }else{
    document.getElementById("reserved-banner").style.display = "none";
  }
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
