let contacts = [];

if (document.getElementById("contact")) {
    loadContacts();
}



async function loadContacts() {

    try {

        let response = await fetch(
            "https://my-json-server.typicode.com/thenmozhikavithak-png/phonebook-api/contacts"
        );

        let apiData = await response.json();

        let localData =
            JSON.parse(localStorage.getItem("contacts")) || [];

        contacts = [...apiData, ...localData];

        displayContacts(contacts);

    } catch (error) {

        console.log("Load Error:", error);
    }
}



function displayContacts(data) {

    let result = "";

    data.forEach((item, index) => {

        result += `
        <div class="text" onclick="showContact(${index})">
            <p><b>${item.name}</b></p>
        </div>
        `;
    });

    document.getElementById("contact").innerHTML = result;
}



function showContact(index) {

    let person = contacts[index];

    document.getElementById("contact").innerHTML = `
    <div class="text">
        <h3>${person.name}</h3>
        <p>${person.phone}</p>
        <p>${person.email}</p>

        <button onclick="loadContacts()">Back</button>
    </div>
    `;
}



function add() {

    try {

        let Name = document.getElementById("name").value;
        let Email = document.getElementById("mail").value;
        let Phone = document.getElementById("num").value;

        let users =
            JSON.parse(localStorage.getItem("contacts")) || [];

        users.push({
            name: Name,
            email: Email,
            phone: Phone
        });

        localStorage.setItem(
            "contacts",
            JSON.stringify(users)
        );

        alert("Contact Added");

        window.location.href = "index.html";

    } catch (error) {

        console.log("Add Error:", error);
    }
}



function edit(index) {

    try {

        let newName =
            document.getElementById("name1").value.trim();

        let newPhone =
            document.getElementById("num1").value.trim();

        let newEmail =
            document.getElementById("email1").value.trim();

        let users =
            JSON.parse(localStorage.getItem("contacts")) || [];

        users = users.map((item, i) => {

            if (i === index) {
                return {
                    ...item,
                    name: newName || item.name,
                    phone: newPhone || item.phone,
                    email: newEmail || item.email
                };
            }

            return item;
        });

        localStorage.setItem(
            "contacts",
            JSON.stringify(users)
        );

        alert("Contact Updated");

        window.location.href = "index.html";

    } catch (error) {

        console.log("Edit Error:", error);
    }
}



function deleteData(index) {

    try {

        let check = confirm("Do you want to delete this contact?");

        if (!check) {
            return;
        }

        let users =
            JSON.parse(localStorage.getItem("contacts")) || [];

        users.splice(index, 1);

        localStorage.setItem(
            "contacts",
            JSON.stringify(users)
        );

        alert("Contact Deleted");

        loadContacts();

    } catch (error) {

        console.log("Delete Error:", error);
    }
}



function search() {

    try {

        let text =
            document.getElementById("search")
            .value
            .toLowerCase();

        let filtered = contacts.filter(user =>
            user.name.toLowerCase().includes(text) ||
            user.phone.toLowerCase().includes(text) ||
            user.email.toLowerCase().includes(text)
        );

        displayContacts(filtered);

    } catch (error) {

        console.log("Search Error:", error);
    }
}