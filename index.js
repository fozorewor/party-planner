const API = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/events/events";
const app = document.querySelector("#app");

// State
const state = {
  parties: [],
  selectedParty: null
};

async function fetchParties() {
  try {
    const res = await fetch(API);
    const json = await res.json();
    state.parties = json.data;
    render();
  } catch (err) {
    console.error("Error fetching parties:", err);
  }
}

async function fetchParty(id) {
  try {
    const res = await fetch(`${API}/${id}`);
    const json = await res.json();
    state.selectedParty = json.data;
    render();
  } catch (err) {
    console.error("Error fetching party:", err);
  }
}

// Party list
function PartyList() {
  const section = document.createElement("section");
  section.className = "party-list";

  const title = document.createElement("h2");
  title.textContent = "Upcoming Parties";

  const ul = document.createElement("ul");

  state.parties.forEach(party => {
    const li = document.createElement("li");
    li.textContent = party.name;

    if (state.selectedParty?.id === party.id) {
      li.classList.add("selected");
    }

    li.addEventListener("click", () => fetchParty(party.id));
    ul.appendChild(li);
  });

  section.append(title, ul);
  return section;
}

// Party Details
function PartyDetails() {
  const section = document.createElement("section");
  section.className = "party-details";

  if (!state.selectedParty) {
    section.innerHTML = `<p>Select a party to see details</p>`;
    return section;
  }

  const party = state.selectedParty;

  section.innerHTML = `
    <h2>${party.name} #${party.id}</h2>
    <p><strong>${party.date}</strong></p>
    <p><em>${party.location}</em></p>
    <p>${party.description}</p>
  `;

  return section;
}

// Render function
function render() {
  app.innerHTML = "";

  const header = document.createElement("h1");
  header.textContent = "Party Planner";

  const container = document.createElement("div");
  container.className = "container";

  container.append(
    PartyList(),
    PartyDetails()
  );

  app.append(header, container);
}

render(); 
fetchParties();
