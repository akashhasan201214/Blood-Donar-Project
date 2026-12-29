// Get saved data from Local Storage

let donors = JSON.parse(
    localStorage.getItem("donors") || "[]"
);

let requests = JSON.parse(
    localStorage.getItem("requests") || "[]"
);


// Save donor data

function saveDonors() {
    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );
}


// Save emergency requests

function saveRequests() {
    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );
}


// DONOR REGISTRATION

document.getElementById("donorForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("donorName").value.trim();
    let blood = document.getElementById("donorBlood").value;
    let phone = document.getElementById("donorPhone").value.trim();
    let district = document.getElementById("donorDistrict").value.trim();
    let area = document.getElementById("donorArea").value.trim();

    // Check duplicate phone number

    let exists = donors.some(function(donor) {
        return donor.phone === phone;
    });

    if (exists) {
        document.getElementById("donorMessage").innerText =
            "এই নম্বর দিয়ে আগে Registration করা হয়েছে!";
        return;
    }

    // Create donor object

    let donor = {
        name: name,
        blood: blood,
        phone: phone,
        district: district,
        area: area
    };

    // Add donor

    donors.push(donor);

    saveDonors();

    document.getElementById("donorMessage").innerText =
        "Registration Successful!";

    document.getElementById("donorForm").reset();

});


// SEARCH DONOR

document.getElementById("searchForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let blood = document.getElementById("searchBlood").value;

    let district = document.getElementById("searchDistrict")
        .value.trim().toLowerCase();

    let results = donors.filter(function(donor) {

        let bloodMatch =
            blood === "" || donor.blood === blood;

        let districtMatch =
            district === "" ||
            donor.district.toLowerCase().includes(district);

        return bloodMatch && districtMatch;

    });

    showDonors(results);

});


// DISPLAY DONORS

function showDonors(results) {

    let output = document.getElementById("donorResults");

    output.innerHTML = "";

    if (results.length === 0) {

        output.innerText =
            "কোনো ডোনার পাওয়া যায়নি!";

        return;
    }

    results.forEach(function(donor) {

        let card = document.createElement("div");

        card.className = "donor-card";

        let name = document.createElement("h3");
        name.textContent = donor.name;

        let blood = document.createElement("p");
        blood.textContent = "Blood Group: " + donor.blood;

        let district = document.createElement("p");
        district.textContent = "District: " + donor.district;

        let area = document.createElement("p");
        area.textContent = "Area: " + donor.area;

        let phone = document.createElement("p");
        phone.textContent = "Phone: " + donor.phone;

        card.append(
            name,
            blood,
            district,
            area,
            phone
        );

        output.appendChild(card);

    });

}


// EMERGENCY BLOOD REQUEST

document.getElementById("requestForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let patient = document.getElementById("patientName").value.trim();

    let blood = document.getElementById("requestBlood").value;

    let units = document.getElementById("units").value;

    let hospital = document.getElementById("hospital").value.trim();

    let district = document.getElementById("requestDistrict").value.trim();

    let phone = document.getElementById("contactPhone").value.trim();


    // Create request object

    let request = {

        patient: patient,

        blood: blood,

        units: units,

        hospital: hospital,

        district: district,

        phone: phone,

        date: new Date().toLocaleString()

    };


    // Save request

    requests.push(request);

    saveRequests();


    document.getElementById("requestMessage").innerText =
        "আপনার জরুরি রক্তের অনুরোধ সফলভাবে জমা হয়েছে!";

    document.getElementById("requestForm").reset();

});


// Show all donors when page loads

showDonors(donors);