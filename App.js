const API_URL = "https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT";

// Elements
const tbody = document.getElementById("devicesTbody");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const statusBadge = document.getElementById("statusBadge");

const btnReload = document.getElementById("btnReload");
const btnOpenCreate = document.getElementById("btnOpenCreate");
const searchInput = document.getElementById("searchInput");

// Modal + form
const deviceModalEl = document.getElementById("deviceModal");
const deviceModal = new bootstrap.Modal(deviceModalEl);

const deviceForm = document.getElementById("deviceForm");
const modalTitle = document.getElementById("modalTitle");

const deviceId = document.getElementById("deviceId");
const DeviceName = document.getElementById("DeviceName");
const IClient = document.getElementById("IClient");
const DireccionCode = document.getElementById("DireccionCode");
const DireccionText = document.getElementById("DireccionText");
const DateField = document.getElementById("Date");

const toastEl = document.getElementById("appToast");
const toastMsg = document.getElementById("toastMsg");
const toast = new bootstrap.Toast(toastEl);

// Direcciones
const DIRECTIONS = {
  1: "Adelante",
  2: "Detener",
  3: "Atras",
  4: "Vuelta derecha adelante",
  5: "Vuelta izquierda adelante",
  6: "Vuelta derecha atras",
  7: "Vuelta izquierda atras",
  8: "Giro 90º derecha",
  9: "Giro 90º izquierda"
};

let devicesCache = [];

// Helpers
function showToast(message) {
  toastMsg.textContent = message;
  toast.show();
}

function setStatus(text, type = "secondary") {
  statusBadge.className = `badge rounded-pill px-3 py-2 text-bg-${type}`;
  statusBadge.textContent = text;
}

function toLocalDatetimeValue(dateStr) {
  // MockAPI suele traer un ISO
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "";

  const pad = (n) => String(n).padStart(2, "0");

  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  const hh = pad(d.getHours());
  const min = pad(d.getMinutes());

  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "Sin fecha";

  return d.toLocaleString("es-MX", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function sanitize(str) {
  return String(str ?? "").replace(/[<>&"]/g, (c) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    '"': "&quot;"
  }[c]));
}

function directionLabel(code) {
  const c = Number(code);
  return DIRECTIONS[c] ?? "Desconocido";
}

function validateIPv4(ip) {
  // Validación simple (no perfecta, pero suficiente)
  const regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  return regex.test(ip.trim());
}

// API
async function apiGetAll() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al consultar la API");
  return await res.json();
}

async function apiCreate(payload) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Error al crear");
  return await res.json();
}

async function apiUpdate(id, payload) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Error al actualizar");
  return await res.json();
}

async function apiDelete(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  if (!res.ok) throw new Error("Error al eliminar");
  return await res.json();
}

// Render
function renderTable(devices) {
  tbody.innerHTML = "";

  totalCount.textContent = devices.length;

  if (!devices.length) {
    emptyState.classList.remove("d-none");
    return;
  }

  emptyState.classList.add("d-none");

  for (const d of devices) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td><span class="badge text-bg-light text-dark">${sanitize(d.id)}</span></td>

      <td>
        <div class="fw-bold">${sanitize(d.DeviceName)}</div>
        <small class="text-secondary">Code: ${sanitize(d.DireccionCode)}</small>
      </td>

      <td>
        <div class="fw-semibold">${sanitize(d.DireccionText)}</div>
        <small class="text-secondary">${sanitize(directionLabel(d.DireccionCode))}</small>
      </td>

      <td>
        <code>${sanitize(d.IClient)}</code>
      </td>

      <td>
        <span class="small-muted">${sanitize(formatDate(d.Date))}</span>
      </td>

      <td class="text-end">
        <div class="btn-group">
          <button class="btn btn-sm btn-outline-light" data-action="edit" data-id="${sanitize(d.id)}">
            <i class="bi bi-pencil-square"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${sanitize(d.id)}">
            <i class="bi bi-trash3"></i>
          </button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  }
}

// Load
async function loadDevices() {
  try {
    setStatus("Conectando...", "secondary");

    const data = await apiGetAll();

    // Orden: más recientes arriba
    data.sort((a, b) => new Date(b.Date) - new Date(a.Date));

    devicesCache = data;
    renderTable(data);

    setStatus("Online", "success");
  } catch (err) {
    console.error(err);
    setStatus("Offline", "danger");
    showToast("No se pudo cargar la lista. Revisa tu conexión o la API.");
  }
}

// Search
function applySearch() {
  const q = searchInput.value.trim().toLowerCase();

  if (!q) {
    renderTable(devicesCache);
    return;
  }

  const filtered = devicesCache.filter(d => {
    const text = `
      ${d.DeviceName}
      ${d.IClient}
      ${d.DireccionText}
      ${d.DireccionCode}
    `.toLowerCase();

    return text.includes(q);
  });

  renderTable(filtered);
}

// Modal
function resetForm() {
  deviceId.value = "";
  DeviceName.value = "";
  IClient.value = "";
  DireccionCode.value = "";
  DireccionText.value = "";
  DateField.value = "";
}

function openCreateModal() {
  resetForm();
  modalTitle.textContent = "Nuevo dispositivo";
  deviceModal.show();
}

function openEditModal(device) {
  modalTitle.textContent = `Editar dispositivo #${device.id}`;

  deviceId.value = device.id;
  DeviceName.value = device.DeviceName ?? "";
  IClient.value = device.IClient ?? "";
  DireccionCode.value = String(device.DireccionCode ?? "");
  DireccionText.value = device.DireccionText ?? "";
  DateField.value = toLocalDatetimeValue(device.Date);

  deviceModal.show();
}

// Form logic
DireccionCode.addEventListener("change", () => {
  const code = Number(DireccionCode.value);
  DireccionText.value = DIRECTIONS[code] ?? "";
});

deviceForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = deviceId.value.trim();
  const name = DeviceName.value.trim();
  const ip = IClient.value.trim();
  const code = Number(DireccionCode.value);
  const text = DireccionText.value.trim();
  const date = DateField.value;

  if (!name || !ip || !code || !text || !date) {
    showToast("Completa todos los campos.");
    return;
  }

  if (!validateIPv4(ip)) {
    showToast("La IP no parece válida (IPv4). Ej: 192.168.0.10");
    return;
  }

  const payload = {
    DeviceName: name,
    IClient: ip,
    DireccionCode: code,
    DireccionText: text,
    Date: new Date(date).toISOString()
  };

  try {
    setStatus("Guardando...", "warning");

    if (!id) {
      await apiCreate(payload);
      showToast("Dispositivo creado ✅");
    } else {
      await apiUpdate(id, payload);
      showToast("Dispositivo actualizado ✅");
    }

    deviceModal.hide();
    await loadDevices();
  } catch (err) {
    console.error(err);
    setStatus("Error", "danger");
    showToast("Ocurrió un error al guardar.");
  } finally {
    setStatus("Online", "success");
  }
});

// Actions (Edit / Delete)
tbody.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (!action || !id) return;

  const device = devicesCache.find(d => String(d.id) === String(id));
  if (!device) return;

  if (action === "edit") {
    openEditModal(device);
  }

  if (action === "delete") {
    const ok = confirm(`¿Seguro que quieres eliminar el dispositivo #${id}?`);
    if (!ok) return;

    try {
      setStatus("Eliminando...", "warning");
      await apiDelete(id);
      showToast("Eliminado 🗑️");
      await loadDevices();
    } catch (err) {
      console.error(err);
      setStatus("Error", "danger");
      showToast("No se pudo eliminar.");
    } finally {
      setStatus("Online", "success");
    }
  }
});

// Buttons
btnReload.addEventListener("click", loadDevices);
btnOpenCreate.addEventListener("click", openCreateModal);
searchInput.addEventListener("input", applySearch);

// Init
loadDevices();
