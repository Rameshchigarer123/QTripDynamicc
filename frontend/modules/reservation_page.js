import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  // Place holder for functionality to work in the Stubs
  try{
    let response=await fetch(`${config.backendEndpoint}/reservations/`);
    let data=await response.json();
    return data;
  }catch(error){
    return null;
  }
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  if (reservations.length === 0) {
    document.getElementById("no-reservation-banner").style.display = "block";
    document.getElementById("reservation-table-parent").style.display = "none";
    return;
  }
  document.getElementById("no-reservation-banner").style.display = "none";
  document.getElementById("reservation-table-parent").style.display = "block";
  let table = document.getElementById("reservation-table");
  for (let i = 0; i < reservations.length; i++) {
    let row = table.insertRow();
    row.insertCell().textContent = reservations[i].id;
    row.insertCell().textContent = reservations[i].name;
    row.insertCell().textContent = reservations[i].adventureName;
    row.insertCell().textContent = reservations[i].person;
    row.insertCell().textContent = new Date(
      reservations[i].date
    ).toLocaleDateString("en-IN");
    row.insertCell().textContent = reservations[i].price;
    const bookingTime = new Date(reservations[i].time)
      .toLocaleString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: true,
      })
      .replace(" at ", ", ");
    row.insertCell().textContent = bookingTime;
    let buttonCell = row.insertCell();
    buttonCell.innerHTML = `
      <button
        class="reservation-visit-button"
        id="${reservations[i].id}">
        <a href="../detail/?adventure=${reservations[i].adventure}">
          Visit Adventure
        </a>
      </button>
    `;
  }
}
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table

  //Conditionally render the no-reservation-banner and reservation-table-parent

  /*
    Iterating over reservations, adding it to table (into div with class "reservation-table") and link it correctly to respective adventure
    The last column of the table should have a "Visit Adventure" button with id=<reservation-id>, class=reservation-visit-button and should link to respective adventure page

    Note:
    1. The date of adventure booking should appear in the format D/MM/YYYY (en-IN format) Example:  4/11/2020 denotes 4th November, 2020
    2. The booking time should appear in a format like 4 November 2020, 9:32:31 pm
  */



export { fetchReservations, addReservationToTable };
