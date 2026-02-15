const eventList = document.getElementById("eventList");

function addEvent() {
    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const desc = document.getElementById("description").value;

    if (title === "" || date === "") {
        alert("Please fill title and date");
        return;
    }

    // Remove empty message
    if (eventList.innerHTML.includes("No events yet")) {
        eventList.innerHTML = "";
    }

    eventList.innerHTML += `
        <div class="event">
            <h3>${title}</h3>
            <p><b>Date:</b> ${date}</p>
            <p><b>Category:</b> ${category}</p>
            <p>${desc}</p>
        </div>
    `;

    clearInputs();
}

function clearInputs() {
    document.getElementById("title").value = "";
    document.getElementById("date").value = "";
    document.getElementById("description").value = "";
}

function clearEvents() {
    eventList.innerHTML =
        '<p class="empty">No events yet. Add your first event!</p>';
}

function addSample() {
    eventList.innerHTML = `
        <div class="event">
            <h3>Web Dev Workshop</h3>
            <p><b>Date:</b> 2026-02-10</p>
            <p><b>Category:</b> Workshop</p>
            <p>Learn HTML, CSS & JS</p>
        </div>
        <div class="event">
            <h3>Tech Conference</h3>
            <p><b>Date:</b> 2026-02-15</p>
            <p><b>Category:</b> Conference</p>
            <p>Latest trends in technology</p>
        </div>
    `;
}
