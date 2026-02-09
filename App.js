// API Configuration
const API_URL = 'https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT';

// Direction mapping
const DIRECTION_MAPPING = {
    '1': { text: 'Adelante', icon: 'bi-arrow-up-circle-fill' },
    '2': { text: 'Detener', icon: 'bi-stop-circle-fill' },
    '3': { text: 'Atrás', icon: 'bi-arrow-down-circle-fill' },
    '4': { text: 'Vuelta derecha adelante', icon: 'bi-arrow-up-right-circle-fill' },
    '5': { text: 'Vuelta izquierda adelante', icon: 'bi-arrow-up-left-circle-fill' },
    '6': { text: 'Vuelta derecha atrás', icon: 'bi-arrow-down-right-circle-fill' },
    '7': { text: 'Vuelta izquierda atrás', icon: 'bi-arrow-down-left-circle-fill' },
    '8': { text: 'Giro 90º derecha', icon: 'bi-arrow-clockwise' },
    '9': { text: 'Giro 90º izquierda', icon: 'bi-arrow-counterclockwise' }
};

// Global state
let devices = [];
let isEditing = false;
let currentEditId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    await loadDevices();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Form submit
    document.getElementById('deviceForm').addEventListener('submit', handleFormSubmit);
    
    // Search
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Filter
    document.getElementById('filterDirection').addEventListener('change', handleFilter);
    
    // Direction preview
    document.getElementById('directionCode').addEventListener('change', updateDirectionPreview);
}

// CRUD Operations

// READ - Get all devices
async function loadDevices() {
    try {
        showLoading(true);
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        devices = await response.json();
        renderDevices(devices);
        updateStats(devices);
        showLoading(false);
        
    } catch (error) {
        console.error('Error loading devices:', error);
        showToast('Error al cargar los dispositivos', 'error');
        showLoading(false);
        showEmptyState(true);
    }
}

// CREATE - Add new device
async function createDevice(deviceData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(deviceData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const newDevice = await response.json();
        devices.push(newDevice);
        renderDevices(devices);
        updateStats(devices);
        showToast('Dispositivo creado exitosamente', 'success');
        
        return newDevice;
        
    } catch (error) {
        console.error('Error creating device:', error);
        showToast('Error al crear el dispositivo', 'error');
        throw error;
    }
}

// UPDATE - Update existing device
async function updateDevice(id, deviceData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(deviceData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const updatedDevice = await response.json();
        const index = devices.findIndex(d => d.id === id);
        if (index !== -1) {
            devices[index] = updatedDevice;
        }
        renderDevices(devices);
        updateStats(devices);
        showToast('Dispositivo actualizado exitosamente', 'success');
        
        return updatedDevice;
        
    } catch (error) {
        console.error('Error updating device:', error);
        showToast('Error al actualizar el dispositivo', 'error');
        throw error;
    }
}

// DELETE - Delete device
async function deleteDevice(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este dispositivo?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        devices = devices.filter(d => d.id !== id);
        renderDevices(devices);
        updateStats(devices);
        showToast('Dispositivo eliminado exitosamente', 'success');
        
    } catch (error) {
        console.error('Error deleting device:', error);
        showToast('Error al eliminar el dispositivo', 'error');
    }
}

// Render Functions

function renderDevices(devicesToRender) {
    const container = document.getElementById('devicesContainer');
    
    if (devicesToRender.length === 0) {
        showEmptyState(true);
        container.innerHTML = '';
        return;
    }
    
    showEmptyState(false);
    
    container.innerHTML = devicesToRender.map((device, index) => {
        const direction = DIRECTION_MAPPING[device.DireccionCode] || { text: 'Desconocida', icon: 'bi-question-circle' };
        
        return `
            <div class="device-card" style="animation-delay: ${index * 0.1}s">
                <div class="device-header">
                    <span class="device-id">
                        <i class="bi bi-hash"></i> ${device.id}
                    </span>
                    <div class="device-actions">
                        <button class="btn-icon btn-edit" onclick="openEditModal('${device.id}')" title="Editar">
                            <i class="bi bi-pencil-fill"></i>
                        </button>
                        <button class="btn-icon btn-delete" onclick="deleteDevice('${device.id}')" title="Eliminar">
                            <i class="bi bi-trash-fill"></i>
                        </button>
                    </div>
                </div>
                
                <h3 class="device-name">
                    <i class="bi bi-robot"></i> ${device.DeviceName}
                </h3>
                
                <div class="device-info">
                    <div class="info-row">
                        <i class="bi bi-chat-left-text"></i>
                        <span class="label">Descripción:</span>
                        <span class="value">${device.DireccionText}</span>
                    </div>
                    
                    <div class="info-row">
                        <i class="bi bi-calendar-event"></i>
                        <span class="label">Fecha:</span>
                        <span class="value">${formatDate(device.Date)}</span>
                    </div>
                    
                    <div class="info-row">
                        <i class="bi bi-globe"></i>
                        <span class="label">IP Cliente:</span>
                        <span class="value">${device.IClient}</span>
                    </div>
                    
                    <div class="direction-badge direction-${device.DireccionCode}">
                        <i class="${direction.icon} direction-icon"></i>
                        ${direction.text}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateStats(devicesToAnalyze) {
    const total = devicesToAnalyze.length;
    const moving = devicesToAnalyze.filter(d => d.DireccionCode !== '2').length;
    const active = devicesToAnalyze.filter(d => d.DireccionCode && d.DireccionCode !== '2').length;
    const lastUpdate = devicesToAnalyze.length > 0 
        ? formatTime(devicesToAnalyze[devicesToAnalyze.length - 1].Date) 
        : '--';
    
    document.getElementById('totalDevices').textContent = total;
    document.getElementById('activeDevices').textContent = active;
    document.getElementById('movingDevices').textContent = moving;
    document.getElementById('lastUpdate').textContent = lastUpdate;
}

// Modal Functions

function openAddModal() {
    isEditing = false;
    currentEditId = null;
    
    document.getElementById('deviceModalLabel').innerHTML = '<i class="bi bi-plus-circle"></i> Nuevo Dispositivo';
    document.getElementById('deviceForm').reset();
    document.getElementById('deviceId').value = '';
    
    resetDirectionPreview();
}

async function openEditModal(id) {
    isEditing = true;
    currentEditId = id;
    
    const device = devices.find(d => d.id === id);
    if (!device) {
        showToast('Dispositivo no encontrado', 'error');
        return;
    }
    
    document.getElementById('deviceModalLabel').innerHTML = '<i class="bi bi-pencil-fill"></i> Editar Dispositivo';
    document.getElementById('deviceId').value = device.id;
    document.getElementById('deviceName').value = device.DeviceName;
    document.getElementById('directionText').value = device.DireccionText;
    document.getElementById('directionCode').value = device.DireccionCode;
    
    updateDirectionPreview();
    
    const modal = new bootstrap.Modal(document.getElementById('deviceModal'));
    modal.show();
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const deviceData = {
        DeviceName: document.getElementById('deviceName').value.trim(),
        DireccionText: document.getElementById('directionText').value.trim(),
        DireccionCode: document.getElementById('directionCode').value,
        Date: new Date().toISOString(),
        IClient: generateRandomIP()
    };
    
    try {
        if (isEditing && currentEditId) {
            await updateDevice(currentEditId, deviceData);
        } else {
            await createDevice(deviceData);
        }
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('deviceModal'));
        modal.hide();
        
        // Reset form
        document.getElementById('deviceForm').reset();
        resetDirectionPreview();
        
    } catch (error) {
        console.error('Error in form submit:', error);
    }
}

// Search and Filter

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    const filterValue = document.getElementById('filterDirection').value;
    
    let filtered = devices;
    
    if (searchTerm) {
        filtered = filtered.filter(device => 
            device.DeviceName.toLowerCase().includes(searchTerm) ||
            device.id.toLowerCase().includes(searchTerm) ||
            device.DireccionText.toLowerCase().includes(searchTerm)
        );
    }
    
    if (filterValue) {
        filtered = filtered.filter(device => device.DireccionCode === filterValue);
    }
    
    renderDevices(filtered);
}

function handleFilter(e) {
    const filterValue = e.target.value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    let filtered = devices;
    
    if (filterValue) {
        filtered = filtered.filter(device => device.DireccionCode === filterValue);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(device => 
            device.DeviceName.toLowerCase().includes(searchTerm) ||
            device.id.toLowerCase().includes(searchTerm) ||
            device.DireccionText.toLowerCase().includes(searchTerm)
        );
    }
    
    renderDevices(filtered);
}

// UI Helper Functions

function updateDirectionPreview() {
    const code = document.getElementById('directionCode').value;
    const preview = document.getElementById('directionPreview');
    
    if (code && DIRECTION_MAPPING[code]) {
        const direction = DIRECTION_MAPPING[code];
        preview.classList.add('active');
        preview.innerHTML = `
            <div class="preview-icon">
                <i class="${direction.icon}"></i>
            </div>
            <p><strong>${direction.text}</strong></p>
        `;
    } else {
        resetDirectionPreview();
    }
}

function resetDirectionPreview() {
    const preview = document.getElementById('directionPreview');
    preview.classList.remove('active');
    preview.innerHTML = `
        <div class="preview-icon">
            <i class="bi bi-arrow-up-circle"></i>
        </div>
        <p>Selecciona una dirección</p>
    `;
}

function showLoading(show) {
    document.getElementById('loadingSpinner').style.display = show ? 'block' : 'none';
}

function showEmptyState(show) {
    document.getElementById('emptyState').style.display = show ? 'block' : 'none';
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toast.classList.remove('success', 'error', 'warning');
    toast.classList.add(type);
    toastMessage.textContent = message;
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}

// Utility Functions

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('es-ES', options);
}

function formatTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'Ahora';
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
}

function generateRandomIP() {
    return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
}

// Export functions for inline event handlers
window.openAddModal = openAddModal;
window.openEditModal = openEditModal;
window.deleteDevice = deleteDevice;