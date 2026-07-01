// ===============================
// DATA STORAGE
// ===============================
let lostItems = JSON.parse(localStorage.getItem("lostItems")) || [];
let foundItems = JSON.parse(localStorage.getItem("foundItems")) || [];


function toggleTheme() {
    document.body.classList.toggle("dark");
}
// ===============================
// SAVE DATA
// ===============================
function saveData() {
    localStorage.setItem("lostItems", JSON.stringify(lostItems));
    localStorage.setItem("foundItems", JSON.stringify(foundItems));
}

// ===============================
// ADD LOST ITEM
// ===============================
function addLost() {

    let name = document.getElementById("lostName").value;
    let item = document.getElementById("lostItem").value;
    let place = document.getElementById("lostPlace").value;
    let contact = document.getElementById("lostContact").value;
    let imageFile = document.getElementById("lostImg").files[0];

    if (!name || !item || !place || !contact) {
        alert("Please fill all fields!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function () {

        lostItems.push({
            id: Date.now(),
            name,
            item,
            place,
            contact,
            image: reader.result || ""
        });

        saveData();
        displayLost();

        document.getElementById("lostName").value = "";
        document.getElementById("lostItem").value = "";
        document.getElementById("lostPlace").value = "";
        document.getElementById("lostContact").value = "";
        document.getElementById("lostImg").value = "";
    };

    if (imageFile) reader.readAsDataURL(imageFile);
    else reader.onload();
}

// ===============================
// ADD FOUND ITEM
// ===============================
function addFound() {

    let name = document.getElementById("foundName").value;
    let item = document.getElementById("foundItem").value;
    let place = document.getElementById("foundPlace").value;
    let contact = document.getElementById("foundContact").value;
    let imageFile = document.getElementById("foundImg").files[0];

    if (!name || !item || !place || !contact) {
        alert("Please fill all fields!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function () {

        foundItems.push({
            id: Date.now(),
            name,
            item,
            place,
            contact,
            image: reader.result || ""
        });

        saveData();
        displayFound();

        document.getElementById("foundName").value = "";
        document.getElementById("foundItem").value = "";
        document.getElementById("foundPlace").value = "";
        document.getElementById("foundContact").value = "";
        document.getElementById("foundImg").value = "";
    };

    if (imageFile) reader.readAsDataURL(imageFile);
    else reader.onload();
}

// ===============================
// DISPLAY LOST ITEMS
// ===============================
function displayLost() {

    let box = document.getElementById("lostList");
    box.innerHTML = "";

    lostItems.forEach(item => {
        box.innerHTML += `
        <div class="card">
            <img src="${item.image || ''}">
            <div class="card-content">
                <h3>${item.item}</h3>
                <p><b>Name:</b> ${item.name}</p>
                <p><b>Place:</b> ${item.place}</p>
                <p><b>Contact:</b> ${item.contact}</p>
            </div>
        </div>`;
    });
}

// ===============================
// DISPLAY FOUND ITEMS
// ===============================
function displayFound() {

    let box = document.getElementById("foundList");
    box.innerHTML = "";

    foundItems.forEach(item => {
        box.innerHTML += `
        <div class="card">
            <img src="${item.image || ''}">
            <div class="card-content">
                <h3>${item.item}</h3>
                <p><b>Name:</b> ${item.name}</p>
                <p><b>Place:</b> ${item.place}</p>
                <p><b>Contact:</b> ${item.contact}</p>
            </div>
        </div>`;
    });
}