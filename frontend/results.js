const table = document.getElementById("bedsTable");

const filters = JSON.parse(localStorage.getItem("bedFilters"));

async function loadBeds() {

    try {

        const res = await fetch("http://localhost:5000/api/beds/filter", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(filters)
        });

        const beds = await res.json();

        table.innerHTML = "";

        beds.forEach(bed => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${bed.number}</td>
                <td>${bed.department}</td>
                <td>${bed.status}</td>
                <td>${bed.patientName || "-"}</td>
            `;

            table.appendChild(row);
        });

    } catch (e) {
        console.error(e);
        alert("Ошибка загрузки данных");
    }
}

function goBack() {
    window.location.href = "glavnauy.html";
}

loadBeds();