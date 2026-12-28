const destinationHTML = document.querySelector(".board__line-destination");
const arrivalHTML = document.querySelector(".board__line-arrival");
const statusHTML = document.querySelector(".board__line-topstatus");

const secondDestinationHTML = document.querySelector(".board__line-nextdestination");
const secondArrivalHTML = document.querySelector(".board__line-next span");
const secondStatusHTML = document.querySelector(".board__line-status");


// Update the time live with current time and keep it updated.
function updateLiveTime() {
  const liveTime = document.querySelector(".board__line-time");
  const timeSeperator = "<span class='board__line-timeseparator'>:</span>";
  const currentTime = new Date().toLocaleTimeString().split(":");

  liveTime.innerHTML = currentTime[0] + timeSeperator + currentTime[1] + timeSeperator + currentTime[2];
}
updateLiveTime();
setInterval(updateLiveTime, 1000);

// Function to convert given string times into minutes to work out lateness etc..
function timeToMinutes(timeToMinutes) {
  const split = timeToMinutes.split(":")
  let hours = split[0] * 60;
  let minutes = Number(split[1]);
  let totalMinutes = hours + minutes;

  return totalMinutes;
}

async function fetchTrainSchedule() {
  try {
    const response = await fetch("sample-worle-departures.json");
    const result = await response.json();

    return result.trainServices;
  } catch (error) {
    console.warn(error);
    document.querySelector(".board__line-one").innerHTML = "<h1 class=\"board__line-destination\">Error</h1>";
    document.querySelector(".board__line-next").textContent = " ";
    document.querySelector(".board__line-nextdestination").textContent = "Please visit helpdesk or main board.";
    document.querySelector(".board__line-status").innerHTML = " ";
  }
}


async function loadTrains() {
  const trainSchedule = await fetchTrainSchedule();
  const trains = [];

  if (trainSchedule) {
    for (const departure of trainSchedule) {
      const train = {
        scheduled_departure: departure.std,
        destination: departure.destination[0].locationName,
        status: departure.etd,
      }
    
      if (departure.etd) {
        if (departure.etd == "On time") {
          train.status = "<span style=\"color: greenyellow;\">On Time</span>"
        } else if (departure.etd == "Cancelled") {
          train.status = "Cancelled"
        } else if (departure.etd == "Delayed") {
          train.status = "Delayed"
        } else {

          let estimateDepartureMinutes = timeToMinutes(departure.etd);
          let scheduledDepartureMinutes = timeToMinutes(departure.std);
          let minutesLate = estimateDepartureMinutes - scheduledDepartureMinutes;
          
          if (minutesLate <= 0) {
            train.status = "On Time"
          } else {
            train.status = minutesLate + " Minutes late."
          }
        }
      } else {
        console.log('No etd found for train.')
      }

      trains.push(train);
    }
  }
  

  return trains;
}

async function displayTrains() {
  const loadedTrains = await loadTrains();

  if (loadedTrains) {
    destinationHTML.innerHTML = loadedTrains[0].destination;
    arrivalHTML.innerHTML = loadedTrains[0].scheduled_departure;
    statusHTML.innerHTML = loadedTrains[0].status;

    secondDestinationHTML.innerHTML = loadedTrains[1].destination;
    secondArrivalHTML.innerHTML = loadedTrains[1].scheduled_departure;
    secondStatusHTML.innerHTML = loadedTrains[1].status
  }
}

displayTrains();
setInterval(displayTrains, 30000)