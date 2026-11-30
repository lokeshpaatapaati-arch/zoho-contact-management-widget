
// STEP 1: Create sample Contact records

const contacts = [
    {
        Full_Name: "John Smith",
        Email: "john@example.com",
        Phone: "9876543210",
        Account_Name: "ABC Technologies",
        Mobile: "9876543210",
        Title: "Software Engineer",
        Department: "IT"
    },
    {
        Full_Name: "Sarah Wilson",
        Email: "sarah@example.com",
        Phone: "9876543211",
        Account_Name: "XYZ Solutions",
        Mobile: "9876543211",
        Title: "Project Manager",
        Department: "Operations"
    },
    {
        Full_Name: "David Brown",
        Email: "david@example.com",
        Phone: "9876543212",
        Account_Name: "ABC Technologies",
        Mobile: "9876543212",
        Title: "Business Analyst",
        Department: "Business"
    },
    {
        Full_Name: "Priya Sharma",
        Email: "priya@example.com",
        Phone: "9876543213",
        Account_Name: "Global Services",
        Mobile: "9876543213",
        Title: "HR Manager",
        Department: "Human Resources"
    },
    {
        Full_Name: "Michael Thomas",
        Email: "michael@example.com",
        Phone: "9876543214",
        Account_Name: "XYZ Solutions",
        Mobile: "9876543214",
        Title: "Marketing Specialist",
        Department: "Marketing" 
    }
];

let selectedContactIndex = null;

// STEP 2: Get HTML elements

const tableBody = document.getElementById("contact-table-body");
const searchInput = document.getElementById("contact-search");
const accountFilter = document.getElementById("account-filter");

// STEP 3: Update summary cards

function updateSummary() {

    document.getElementById("total-contacts").textContent =
        contacts.length;

    const uniqueAccounts = new Set(
        contacts.map(function(contact) {
            return contact.Account_Name;
        })
    );

    document.getElementById("total-accounts").textContent =
        uniqueAccounts.size;
}

// STEP 4: Display Contact records


function displayContacts(records) {

    tableBody.innerHTML = records.map(function(contact) {

        const contactIndex = contacts.indexOf(contact);

        return `
            <tr data-index="${contactIndex}" class="contact-row">
                <td>${contact.Full_Name}</td>
                <td>${contact.Email}</td>
                <td>${contact.Phone}</td>
                <td>${contact.Account_Name}</td>
            </tr>
        `;

    }).join("");
}


// STEP 5: Populate Account filter

function populateAccountFilter() {

    const accounts = [...new Set(
        contacts.map(function(contact) {
            return contact.Account_Name;
        })
    )];

    accounts.forEach(function(account) {

        const option = document.createElement("option");

        option.value = account;
        option.textContent = account;

        accountFilter.appendChild(option);
    });
}

// STEP 6: Search and filter Contacts

function filterContacts() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedAccount = accountFilter.value;

    const filteredContacts = contacts.filter(function(contact) {

        const matchesName =
            contact.Full_Name.toLowerCase().includes(searchValue);

        const matchesAccount =
            selectedAccount === "" ||
            contact.Account_Name === selectedAccount;

        return matchesName && matchesAccount;
    });

    displayContacts(filteredContacts);
}

// STEP 7: Listen for user actions

searchInput.addEventListener("input", filterContacts);

accountFilter.addEventListener("change", filterContacts);

// STEP 8: Load Contact dashboard

updateSummary();
populateAccountFilter();
displayContacts(contacts);

// STEP 9: Initialize Zoho Embedded App SDK

if (window.ZOHO && ZOHO.embeddedApp) {

    ZOHO.embeddedApp.init();

    console.log("Zoho SDK initialized");

} else {

    console.log("Zoho SDK is not available");

}

// STEP 10: Select a Contact and Display Details

tableBody.addEventListener("click", function(event) {

    const selectedRow = event.target.closest(".contact-row");

    if (!selectedRow) {
        return;
    }

    const contactIndex = Number(selectedRow.dataset.index);

    selectedContactIndex = contactIndex;

    const selectedContact = contacts[contactIndex];

    document.getElementById("contact-name").value =
        selectedContact.Full_Name || "";

    document.getElementById("contact-email").value =
        selectedContact.Email || "";

    document.getElementById("contact-phone").value =
        selectedContact.Phone || "";

    document.getElementById("contact-mobile").value =
        selectedContact.Mobile || "";

    document.getElementById("contact-title").value =
        selectedContact.Title || "";

    document.getElementById("contact-department").value =
        selectedContact.Department || "";

});


// STEP 11: Save Contact Changes

document.getElementById("save-contact").addEventListener("click", function() {

    if (selectedContactIndex === null) {
        alert("Please select a contact first.");
        return;
    }

    const selectedContact = contacts[selectedContactIndex];

    selectedContact.Full_Name =
        document.getElementById("contact-name").value;

    selectedContact.Email =
        document.getElementById("contact-email").value;

    selectedContact.Phone =
        document.getElementById("contact-phone").value;

    selectedContact.Mobile =
        document.getElementById("contact-mobile").value;

    selectedContact.Title =
        document.getElementById("contact-title").value;

    selectedContact.Department =
        document.getElementById("contact-department").value;

    displayContacts(contacts);

    alert("Contact updated successfully!");

});

