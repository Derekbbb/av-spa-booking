// API Base URL
const API_BASE = 'http://localhost:5000/api';

// Global State
let currentUser = null;
let token = localStorage.getItem('token');
let treatments = [];
let bookings = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  checkAuthStatus();
  loadSpaPhotos();
  loadTreatments();
  navigateTo('home');
  
  // Set today's date in booking and filter inputs
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bookingDate').min = today;
  document.getElementById('blockDate').min = today;
});

// Authentication Functions
async function checkAuthStatus() {
  if (token) {
    try {
      const response = await fetch(`${API_BASE}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        currentUser = await response.json();
        updateNavigation();
      } else {
        localStorage.removeItem('token');
        token = null;
      }
    } catch (err) {
      console.error('Auth check failed:', err);
    }
  }
}

function updateNavigation() {
  const authLink = document.getElementById('authLink');
  const logoutLink = document.getElementById('logoutLink');
  const adminLink = document.getElementById('adminLink');
  const therapistLink = document.getElementById('therapistLink');

  if (currentUser) {
    authLink.style.display = 'none';
    logoutLink.style.display = 'block';

    if (currentUser.role === 'admin') {
      adminLink.style.display = 'block';
      therapistLink.style.display = 'none';
    } else if (currentUser.role === 'therapist') {
      therapistLink.style.display = 'block';
      adminLink.style.display = 'none';
    } else {
      adminLink.style.display = 'none';
      therapistLink.style.display = 'none';
    }
  } else {
    authLink.style.display = 'block';
    logoutLink.style.display = 'none';
    adminLink.style.display = 'none';
    therapistLink.style.display = 'none';
  }
}

async function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showMessage('Please fill in all fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Login failed', 'error');
      return;
    }

    token = data.token;
    currentUser = data.user;
    localStorage.setItem('token', token);
    updateNavigation();
    clearForm(['loginEmail', 'loginPassword']);
    showMessage('Login successful!', 'success');
    setTimeout(() => navigateTo('home'), 1500);
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function register() {
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  if (!name || !email || !password) {
    showMessage('Please fill in all fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role: 'customer' })
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Registration failed', 'error');
      return;
    }

    token = data.token;
    currentUser = data.user;
    localStorage.setItem('token', token);
    updateNavigation();
    clearForm(['registerName', 'registerEmail', 'registerPassword']);
    showMessage('Account created successfully!', 'success');
    setTimeout(() => navigateTo('home'), 1500);
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

function logout() {
  token = null;
  currentUser = null;
  localStorage.removeItem('token');
  updateNavigation();
  navigateTo('home');
  showMessage('Logged out successfully', 'success');
}

// Navigation
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  
  // Show selected page
  const pageElement = document.getElementById(page);
  if (pageElement) {
    pageElement.classList.add('active');
    
    // Load page-specific data
    if (page === 'booking') {
      loadBookingTreatments();
    } else if (page === 'admin') {
      if (currentUser?.role !== 'admin') {
        navigateTo('home');
        showMessage('Admin access required', 'error');
        return;
      }
      switchAdminTab('treatments');
    } else if (page === 'therapist') {
      if (currentUser?.role !== 'therapist') {
        navigateTo('home');
        showMessage('Therapist access required', 'error');
        return;
      }
      switchTherapistTab('schedule');
    }
  }
}

// Home Page
async function loadSpaPhotos() {
  try {
    const response = await fetch(`${API_BASE}/photos`);
    if (!response.ok) throw new Error('Failed to load photos');
    
    const photos = await response.json();
    const gallery = document.getElementById('spaGallery');
    
    if (photos.length === 0) {
      gallery.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No spa photos available yet.</p>';
      return;
    }
    
    gallery.innerHTML = photos.map(photo => `
      <div class="gallery-item">
        <img src="${photo.filepath}" alt="Spa photo">
      </div>
    `).join('');
  } catch (err) {
    console.error('Error loading photos:', err);
  }
}

async function loadTreatments() {
  try {
    const response = await fetch(`${API_BASE}/treatments`);
    if (!response.ok) throw new Error('Failed to load treatments');
    
    treatments = await response.json();
    
    // Display treatments preview on home page
    const preview = document.getElementById('treatmentsPreview');
    if (preview) {
      preview.innerHTML = treatments.slice(0, 6).map(t => `
        <div class="treatment-card">
          <h4>${t.name}</h4>
          <div class="duration">${t.duration} minutes</div>
          <p>${t.description || ''}</p>
          <div class="price">R ${t.price.toFixed(2)}</div>
        </div>
      `).join('');
    }
  } catch (err) {
    console.error('Error loading treatments:', err);
  }
}

// Booking Page
async function loadBookingTreatments() {
  const select = document.getElementById('bookingTreatment');
  select.innerHTML = '<option value="">Choose a treatment...</option>' + 
    treatments.map(t => `<option value="${t._id}">${t.name} (${t.duration} min) - R ${t.price}</option>`).join('');
}

async function updateAvailableSlots() {
  const treatmentId = document.getElementById('bookingTreatment').value;
  const date = document.getElementById('bookingDate').value;
  const timeSelect = document.getElementById('bookingTime');

  if (!treatmentId || !date) {
    timeSelect.innerHTML = '<option value="">Choose a time...</option>';
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/bookings/available-slots/${date}/${treatmentId}`);
    if (!response.ok) throw new Error('Failed to load available slots');
    
    const slots = await response.json();
    
    if (slots.length === 0) {
      timeSelect.innerHTML = '<option value="">No available slots for this date</option>';
      return;
    }
    
    timeSelect.innerHTML = '<option value="">Choose a time...</option>' +
      slots.map(s => `<option value="${s.startTime}">${s.startTime} - ${s.endTime}</option>`).join('');
    
    // Show treatment details
    const treatment = treatments.find(t => t._id === treatmentId);
    if (treatment) {
      const detailsDiv = document.getElementById('treatmentDetails');
      detailsDiv.classList.add('show');
      detailsDiv.innerHTML = `
        <h4>${treatment.name}</h4>
        <p><strong>Duration:</strong> ${treatment.duration} minutes</p>
        <p><strong>Price:</strong> R ${treatment.price.toFixed(2)}</p>
        ${treatment.details && treatment.details.length ? `
          <h5>Includes:</h5>
          <ul>${treatment.details.map(d => `<li>${d}</li>`).join('')}</ul>
        ` : ''}
        ${treatment.description ? `<p>${treatment.description}</p>` : ''}
      `;
    }
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function submitBooking() {
  const name = document.getElementById('bookingName').value;
  const email = document.getElementById('bookingEmail').value;
  const phone = document.getElementById('bookingPhone').value;
  const treatmentId = document.getElementById('bookingTreatment').value;
  const date = document.getElementById('bookingDate').value;
  const startTime = document.getElementById('bookingTime').value;
  const notes = document.getElementById('bookingNotes').value;

  if (!name || !email || !treatmentId || !date || !startTime) {
    showMessage('Please fill in all required fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        treatmentId,
        date,
        startTime,
        notes
      })
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Booking failed', 'error');
      return;
    }

    clearForm([
      'bookingName', 'bookingEmail', 'bookingPhone', 
      'bookingTreatment', 'bookingDate', 'bookingTime', 'bookingNotes'
    ]);
    document.getElementById('treatmentDetails').classList.remove('show');
    
    showMessage(`Booking confirmed! Confirmation email sent to ${email}`, 'success');
    setTimeout(() => navigateTo('home'), 2000);
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Admin Panel - Treatments
async function showAddTreatment() {
  document.getElementById('addTreatmentForm').style.display = 'block';
}

function cancelAddTreatment() {
  document.getElementById('addTreatmentForm').style.display = 'none';
  clearForm(['treatName', 'treatDescription', 'treatDuration', 'treatPrice', 'treatDetails']);
}

async function saveTreatment() {
  const name = document.getElementById('treatName').value;
  const description = document.getElementById('treatDescription').value;
  const duration = parseInt(document.getElementById('treatDuration').value);
  const price = parseFloat(document.getElementById('treatPrice').value);
  const detailsText = document.getElementById('treatDetails').value;
  const details = detailsText ? detailsText.split(',').map(d => d.trim()) : [];

  if (!name || !duration || !price) {
    showMessage('Please fill in required fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/treatments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name, description, duration, price, details })
    });

    if (!response.ok) throw new Error('Failed to save treatment');

    showMessage('Treatment saved successfully!', 'success');
    cancelAddTreatment();
    loadAllTreatments();
    loadTreatments();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function loadAllTreatments() {
  try {
    const response = await fetch(`${API_BASE}/treatments`);
    if (!response.ok) throw new Error('Failed to load treatments');
    
    const treatments = await response.json();
    const tbody = document.querySelector('#treatmentsTable tbody');
    
    tbody.innerHTML = treatments.map(t => `
      <tr>
        <td>${t.name}</td>
        <td>${t.duration} min</td>
        <td>R ${t.price.toFixed(2)}</td>
        <td>
          <button class="btn btn-secondary" onclick="editTreatment('${t._id}')">Edit</button>
          <button class="btn btn-danger" onclick="deleteTreatment('${t._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deleteTreatment(id) {
  if (!confirm('Are you sure you want to delete this treatment?')) return;

  try {
    const response = await fetch(`${API_BASE}/treatments/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) throw new Error('Failed to delete treatment');

    showMessage('Treatment deleted successfully!', 'success');
    loadAllTreatments();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Admin Panel - Blocked Slots
async function showBlockSlot() {
  document.getElementById('blockSlotForm').style.display = 'block';
}

function cancelBlockSlot() {
  document.getElementById('blockSlotForm').style.display = 'none';
  clearForm(['blockDate', 'blockStartTime', 'blockEndTime', 'blockReason']);
}

async function saveBlockedSlot() {
  const date = document.getElementById('blockDate').value;
  const startTime = document.getElementById('blockStartTime').value;
  const endTime = document.getElementById('blockEndTime').value;
  const reason = document.getElementById('blockReason').value;

  if (!date || !startTime || !endTime) {
    showMessage('Please fill in all required fields', 'error');
    return;
  }

  if (startTime >= endTime) {
    showMessage('End time must be after start time', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/blocked-slots`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        date,
        startTime: startTime.replace(':', ':'),
        endTime: endTime.replace(':', ':'),
        reason
      })
    });

    if (!response.ok) throw new Error('Failed to block slot');

    showMessage('Time slot blocked successfully!', 'success');
    cancelBlockSlot();
    loadBlockedSlots();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function loadBlockedSlots() {
  try {
    const response = await fetch(`${API_BASE}/blocked-slots`);
    if (!response.ok) throw new Error('Failed to load blocked slots');
    
    const slots = await response.json();
    const tbody = document.querySelector('#blockedSlotsTable tbody');
    
    tbody.innerHTML = slots.map(s => `
      <tr>
        <td>${new Date(s.date).toLocaleDateString()}</td>
        <td>${s.startTime} - ${s.endTime}</td>
        <td>${s.reason || 'N/A'}</td>
        <td>
          <button class="btn btn-danger" onclick="deleteBlockedSlot('${s._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deleteBlockedSlot(id) {
  if (!confirm('Are you sure you want to remove this block?')) return;

  try {
    const response = await fetch(`${API_BASE}/blocked-slots/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) throw new Error('Failed to delete blocked slot');

    showMessage('Block removed successfully!', 'success');
    loadBlockedSlots();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Admin Panel - Bookings
async function loadAllBookings() {
  const date = document.getElementById('filterBookingDate').value;
  
  try {
    let url = `${API_BASE}/bookings`;
    if (date) url += `?date=${date}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to load bookings');
    
    const bookings = await response.json();
    const tbody = document.querySelector('#allBookingsTable tbody');
    
    tbody.innerHTML = bookings.map(b => `
      <tr>
        <td>${new Date(b.date).toLocaleDateString()}</td>
        <td>${b.startTime}</td>
        <td>${b.customerName}</td>
        <td>${b.treatmentId?.name || 'N/A'}</td>
        <td>${b.therapistId?.name || 'Unassigned'}</td>
        <td><span style="color: ${b.status === 'confirmed' ? 'green' : 'orange'}">${b.status}</span></td>
        <td>
          <button class="btn btn-secondary" onclick="viewBooking('${b._id}')">View</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Admin Panel - Therapists
async function showAddTherapist() {
  document.getElementById('addTherapistForm').style.display = 'block';
}

function cancelAddTherapist() {
  document.getElementById('addTherapistForm').style.display = 'none';
  clearForm(['therapyName', 'therapyEmail', 'therapyPassword', 'therapyCommission']);
}

async function saveTherapist() {
  const name = document.getElementById('therapyName').value;
  const email = document.getElementById('therapyEmail').value;
  const password = document.getElementById('therapyPassword').value;
  const commissionRate = parseFloat(document.getElementById('therapyCommission').value);

  if (!name || !email || !password) {
    showMessage('Please fill in all required fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        name,
        email,
        password,
        role: 'therapist',
        commissionRate
      })
    });

    if (!response.ok) throw new Error('Failed to add therapist');

    showMessage('Therapist added successfully!', 'success');
    cancelAddTherapist();
    loadAllTherapists();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function loadAllTherapists() {
  try {
    const response = await fetch(`${API_BASE}/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to load therapists');
    
    const therapists = await response.json();
    const tbody = document.querySelector('#therapistsTable tbody');
    
    tbody.innerHTML = therapists.filter(t => t.role === 'therapist').map(t => `
      <tr>
        <td>${t.name}</td>
        <td>${t.email}</td>
        <td>${t.commissionRate}%</td>
        <td>
          <button class="btn btn-danger" onclick="deleteTherapist('${t._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deleteTherapist(id) {
  if (!confirm('Are you sure you want to delete this therapist?')) return;

  try {
    const response = await fetch(`${API_BASE}/users/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) throw new Error('Failed to delete therapist');

    showMessage('Therapist deleted successfully!', 'success');
    loadAllTherapists();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Admin Panel - Photos
async function uploadPhoto() {
  const fileInput = document.getElementById('photoInput');
  const file = fileInput.files[0];

  if (!file) {
    showMessage('Please select an image file', 'error');
    return;
  }

  const formData = new FormData();
  formData.append('photo', file);

  try {
    const response = await fetch(`${API_BASE}/photos`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });

    if (!response.ok) throw new Error('Failed to upload photo');

    showMessage('Photo uploaded successfully!', 'success');
    fileInput.value = '';
    loadAdminPhotos();
    loadSpaPhotos();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function loadAdminPhotos() {
  try {
    const response = await fetch(`${API_BASE}/photos`);
    if (!response.ok) throw new Error('Failed to load photos');
    
    const photos = await response.json();
    const grid = document.getElementById('photosGrid');
    
    if (photos.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No photos uploaded yet.</p>';
      return;
    }
    
    grid.innerHTML = photos.map(photo => `
      <div class="photo-item">
        <img src="${photo.filepath}" alt="${photo.originalName}">
        <div class="photo-actions">
          <button class="btn btn-secondary" onclick="togglePhotoVisibility('${photo._id}', ${!photo.isActive})">
            ${photo.isActive ? 'Hide' : 'Show'}
          </button>
          <button class="btn btn-danger" onclick="deletePhoto('${photo._id}')">Delete</button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function togglePhotoVisibility(id, isActive) {
  try {
    const response = await fetch(`${API_BASE}/photos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ isActive })
    });

    if (!response.ok) throw new Error('Failed to update photo');

    showMessage('Photo visibility updated!', 'success');
    loadAdminPhotos();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deletePhoto(id) {
  if (!confirm('Are you sure you want to delete this photo?')) return;

  try {
    const response = await fetch(`${API_BASE}/photos/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) throw new Error('Failed to delete photo');

    showMessage('Photo deleted successfully!', 'success');
    loadAdminPhotos();
    loadSpaPhotos();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Therapist Panel
async function loadTherapistSchedule() {
  const date = document.getElementById('therapistFilterDate').value;
  
  try {
    let url = `${API_BASE}/bookings?role=therapist&userId=${currentUser._id}`;
    if (date) url += `&date=${date}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to load schedule');
    
    const bookings = await response.json();
    const tbody = document.querySelector('#therapistScheduleTable tbody');
    
    tbody.innerHTML = bookings.map(b => `
      <tr>
        <td>${new Date(b.date).toLocaleDateString()}</td>
        <td>${b.startTime}</td>
        <td>${b.treatmentId?.name || 'N/A'}</td>
        <td>${b.customerName}</td>
        <td>${b.status}</td>
      </tr>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function loadTherapistEarnings() {
  const monthInput = document.getElementById('earningsMonth').value;
  if (!monthInput) {
    showMessage('Please select a month', 'error');
    return;
  }

  const [year, month] = monthInput.split('-');

  try {
    const response = await fetch(`${API_BASE}/commission/monthly/${currentUser._id}/${year}/${month}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) throw new Error('Failed to load earnings');

    const data = await response.json();
    
    document.getElementById('totalEarningsAmount').textContent = `R ${data.totalEarnings.toFixed(2)}`;
    
    const paidEarnings = data.commissions
      .filter(c => c.status === 'paid')
      .reduce((sum, c) => sum + c.amount, 0);
    
    document.getElementById('paidEarningsAmount').textContent = `R ${paidEarnings.toFixed(2)}`;
    document.getElementById('pendingEarningsAmount').textContent = `R ${(data.totalEarnings - paidEarnings).toFixed(2)}`;
    
    const tbody = document.querySelector('#commissionsTable tbody');
    tbody.innerHTML = data.commissions.map(c => `
      <tr>
        <td>${new Date(c.date).toLocaleDateString()}</td>
        <td>${c.bookingId?.treatmentId?.name || 'N/A'}</td>
        <td>${c.bookingId?.customerName || 'N/A'}</td>
        <td>R ${c.amount.toFixed(2)}</td>
        <td>${c.status}</td>
      </tr>
    `).join('');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Tab Switching
function switchAdminTab(tab) {
  const tabs = ['treatmentsTab', 'blockedTab', 'bookingsTab', 'therapistsTab', 'photosTab'];
  tabs.forEach(t => {
    const element = document.getElementById(t);
    if (element) element.classList.remove('active');
  });
  
  const element = document.getElementById(tab + 'Tab');
  if (element) {
    element.classList.add('active');
    
    // Load data for the tab
    if (tab === 'treatments') {
      loadAllTreatments();
    } else if (tab === 'blocked') {
      loadBlockedSlots();
    } else if (tab === 'bookings') {
      loadAllBookings();
    } else if (tab === 'therapists') {
      loadAllTherapists();
    } else if (tab === 'photos') {
      loadAdminPhotos();
    }
  }
  
  // Update tab buttons
  document.querySelectorAll('.admin-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

function switchTherapistTab(tab) {
  const tabs = ['scheduleTab', 'earningsTab'];
  tabs.forEach(t => document.getElementById(t).classList.remove('active'));
  
  document.getElementById(tab + 'Tab').classList.add('active');
  
  if (tab === 'schedule') {
    loadTherapistSchedule();
  } else if (tab === 'earnings') {
    const today = new Date();
    const monthValue = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    document.getElementById('earningsMonth').value = monthValue;
    loadTherapistEarnings();
  }
  
  document.querySelectorAll('.therapist-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Modal
function showMessage(message, type = 'success') {
  const modal = document.getElementById('messageModal');
  const modalMessage = document.getElementById('modalMessage');
  const modalTitle = document.getElementById('modalTitle');
  
  modalTitle.textContent = type === 'error' ? 'Error' : 'Success';
  modalMessage.textContent = message;
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('messageModal').style.display = 'none';
}

// Utility
function clearForm(formIds) {
  formIds.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.value = '';
  });
}

function viewBooking(id) {
  // This can be expanded to show detailed booking view
  showMessage('Booking ID: ' + id, 'success');
}

function editTreatment(id) {
  // This can be expanded to show edit form
  showMessage('Edit functionality for treatment: ' + id, 'success');
}
