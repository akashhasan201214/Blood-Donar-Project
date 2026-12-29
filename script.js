
const donors = [
    {
        name: "ডোনার ১",
        blood: "B+",
        district: "ঢাকা",
        upazila: "মিরপুর ১০",
        available: true
    },
    {
        name: "ডোনার ২",
        blood: "B+",
        district: "ঢাকা",
        upazila: "মিরপুর ২",
        available: true
    },
    {
        name: "ডোনার ৩",
        blood: "B+",
        district: "ঢাকা",
        upazila: "মিরপুর ১",
        available: false
    },
    {
        name: "ডোনার ৪",
        blood: "A+",
        district: "ঢাকা",
        upazila: "সাভার",
        available: true
    },
    {
        name: "ডোনার ৫",
        blood: "O+",
        district: "কুমিল্লা",
        upazila: "সদর",
        available: true
    },
    {
        name: "ডোনার ৬",
        blood: "AB+",
        district: "ঢাকা",
        upazila: "মিরপুর",
        available: true
    }
];

// Donor Search

document.getElementById("searchForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const selected = document.querySelector(
        'input[name="blood"]:checked'
    );

    if (!selected) {
        alert("রক্তের গ্রুপ নির্বাচন করুন");
        return;
    }

    const blood = selected.value;
    const district = document.getElementById("district")
        .value.trim().toLowerCase();

    const upazila = document.getElementById("upazila")
        .value.trim().toLowerCase();

    const result = donors.filter(d => {

        return d.blood === blood &&
            (district === "" ||
             d.district.toLowerCase().includes(district)) &&
            (upazila === "" ||
             d.upazila.toLowerCase().includes(upazila));
    });

    showResults(result, blood);

});


// Show Search Results

function showResults(result, blood) {

    const list = document.getElementById("donorList");

    document.getElementById("resultTitle").textContent =
        blood + " ডোনার";

    document.getElementById("resultSubtitle").textContent =
        "মোট " + result.length + " জন ডোনার পাওয়া গেছে";

    list.innerHTML = "";

    if (result.length === 0) {
        list.innerHTML =
            '<p class="empty-message">কোনো ডোনার পাওয়া যায়নি।</p>';
        return;
    }

    result.forEach(d => {

        const card = document.createElement("div");
        card.className = "donor-card";

        const status = d.available
            ? "এখনই রক্ত দিতে পারবেন"
            : "এখন দিতে পারবেন না";

        const statusClass = d.available
            ? "available"
            : "unavailable";

        card.innerHTML = `
            <span class="blood-badge">${d.blood}</span>
            <h3>${d.name}</h3>
            <p>${d.upazila}</p>
            <p class="status ${statusClass}">${status}</p>
            ${d.available
                ? '<button class="red-btn" type="button">কল করুন</button>'
                : ''}
        `;

        list.appendChild(card);
    });
}


// Emergency Request Button

document.getElementById("showAllBtn")
.addEventListener("click", function() {

    document.getElementById("request")
        .scrollIntoView({ behavior: "smooth" });

});


// Donor Registration Button

document.getElementById("allDonorsBtn")
.addEventListener("click", function() {

    alert("Donor Registration Feature পরবর্তী ধাপে তৈরি করব।");

});


// Reset Results

document.getElementById("resetBtn")
.addEventListener("click", function() {

    document.getElementById("searchForm").reset();

    document.getElementById("resultTitle").textContent =
        "B+ ডোনার";

    document.getElementById("resultSubtitle").textContent =
        "সকল ডোনার: নির্বাচিত এলাকা";

    document.getElementById("donorList").innerHTML = `
        <p class="empty-message">
            নতুন করে ডোনার খুঁজুন।
        </p>
    `;

});


// Emergency Request Form

document.getElementById("requestForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const blood = document.getElementById("requestBlood").value;
    const patient = document.getElementById("patientName").value.trim();
    const hospital = document.getElementById("hospital").value.trim();
    const time = document.getElementById("neededTime").value;
    const contact = document.getElementById("contact").value.trim();

    if (!/^[0-9+ -]{10,16}$/.test(contact)) {
        alert("সঠিক ফোন নম্বর দিন।");
        return;
    }

    if (new Date(time) <= new Date()) {
        alert("ভবিষ্যতের সময় নির্বাচন করুন।");
        return;
    }

    document.getElementById("requestMessage").textContent =
        "ডেমো অনুরোধ গ্রহণ করা হয়েছে। Backend যুক্ত না হওয়া পর্যন্ত এটি Database-এ সংরক্ষিত হবে না।";

    alert(
        "Emergency Request\n" +
        "Patient: " + patient + "\n" +
        "Blood: " + blood + "\n" +
        "Hospital: " + hospital
    );

    this.reset();

});
