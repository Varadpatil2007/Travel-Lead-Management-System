const leadForm = document.getElementById("leadForm");
const leadsTableBody = document.getElementById("leadsTableBody");

const API_URL = "http://localhost:5000/api/leads";

// Fetch all leads and display in table
async function fetchLeads() {
  const res = await fetch(API_URL);
  const leads = await res.json();
  leadsTableBody.innerHTML = "";
  leads.forEach(lead => {
    leadsTableBody.innerHTML += `
      <tr data-id="${lead.id}">
        <td class="border p-2">${lead.id}</td>
        <td class="border p-2">${lead.name}</td>
        <td class="border p-2">${lead.phone}</td>
        <td class="border p-2">${lead.email}</td>
        <td class="border p-2">${lead.source}</td>
        <td class="border p-2">${lead.destination}</td>
        <td class="border p-2">${lead.budget}</td>
        <td class="border p-2">
          <select class="statusDropdown border p-1 rounded">
            <option ${lead.status === "New" ? "selected" : ""}>New</option>
            <option ${lead.status === "Contacted" ? "selected" : ""}>Contacted</option>
            <option ${lead.status === "Quoted" ? "selected" : ""}>Quoted</option>
            <option ${lead.status === "Booked" ? "selected" : ""}>Booked</option>
            <option ${lead.status === "Lost" ? "selected" : ""}>Lost</option>
          </select>
        </td>
        <td class="border p-2">
          <button class="editBtn bg-yellow-400 text-white px-2 py-1 rounded">Edit</button>
          <button class="deleteBtn bg-red-500 text-white px-2 py-1 rounded">Delete</button>
        </td>
      </tr>
    `;
  });
}

// Add new lead handler
const addLeadHandler = async (e) => {
  e.preventDefault();
  const lead = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    source: document.getElementById("source").value,
    destination: document.getElementById("destination").value,
    budget: document.getElementById("budget").value,
    status: document.getElementById("status").value
  };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead)
  });

  const data = await res.json();
  alert(data.message);
  leadForm.reset();
  fetchLeads();
};

leadForm.addEventListener("submit", addLeadHandler);

// Delete lead
leadsTableBody.addEventListener("click", async (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    const id = e.target.closest("tr").dataset.id;
    if (confirm("Are you sure you want to delete this lead?")) {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await res.json();
      alert(data.message);
      fetchLeads();
    }
  }
});

// Edit lead
leadsTableBody.addEventListener("click", async (e) => {
  if (e.target.classList.contains("editBtn")) {
    const tr = e.target.closest("tr");
    const id = tr.dataset.id;

    // Fetch single lead
    const res = await fetch(`${API_URL}/${id}`);
    const lead = await res.json();

    // Fill form with lead data
    document.getElementById("name").value = lead.name;
    document.getElementById("phone").value = lead.phone;
    document.getElementById("email").value = lead.email;
    document.getElementById("source").value = lead.source;
    document.getElementById("destination").value = lead.destination;
    document.getElementById("budget").value = lead.budget;
    document.getElementById("status").value = lead.status;

    // Change submit button to update
    const submitBtn = leadForm.querySelector("button[type='submit']");
    submitBtn.textContent = "Update Lead";

    leadForm.onsubmit = async (ev) => {
      ev.preventDefault();
      const updatedLead = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        source: document.getElementById("source").value,
        destination: document.getElementById("destination").value,
        budget: document.getElementById("budget").value,
        status: document.getElementById("status").value
      };

      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedLead)
      });

      const data = await res.json();
      alert(data.message);

      leadForm.reset();
      submitBtn.textContent = "Add Lead";
      leadForm.onsubmit = addLeadHandler; // restore original submit handler
      fetchLeads();
    };
  }
});

// Quick status update dropdown
leadsTableBody.addEventListener("change", async (e) => {
  if (e.target.classList.contains("statusDropdown")) {
    const tr = e.target.closest("tr");
    const id = tr.dataset.id;
    const newStatus = e.target.value;

    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });

    const data = await res.json();
    alert(`Lead status updated to "${newStatus}"`);
    fetchLeads();
  }
});

// Initial fetch
fetchLeads();
