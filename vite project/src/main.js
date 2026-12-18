import './style.css'

const defaultSuppliers = [
  {
    id: 1,
    name: 'Nagpur Auto Spares',
    category: 'Engine Parts',
    location: 'Nagpur',
    phone: '9876543210',
    parts: [
      { name: 'Engine oil filter', stock: 25 },
      { name: 'Piston', stock: 12 },
      { name: 'Brake pad', stock: 40 }
    ]
  },
  {
    id: 2,
    name: 'Metro Parts Hub',
    category: 'Electrical',
    location: 'Pune',
    phone: '9876543211',
    parts: [
      { name: 'Battery', stock: 15 },
      { name: 'Alternator', stock: 8 },
      { name: 'Headlight', stock: 20 }
    ]
  },
  {
    id: 3,
    name: 'QuickFix Components',
    category: 'Brakes',
    location: 'Mumbai',
    phone: '9876543212',
    parts: [
      { name: 'Brake pad', stock: 30 },
      { name: 'Brake disc', stock: 10 },
      { name: 'Brake fluid', stock: 18 }
    ]
  },
  {
    id: 4,
    name: 'RoadReady Supplies',
    category: 'Tyres',
    location: 'Nagpur',
    phone: '9876543213',
    parts: [
      { name: 'Truck tyre', stock: 14 },
      { name: 'Wheel rim', stock: 6 },
      { name: 'Tube', stock: 35 }
    ]
  },
  {
    id: 5,
    name: 'Prime Vehicle Parts',
    category: 'Engine Parts',
    location: 'Nashik',
    phone: '9876543214',
    parts: [
      { name: 'Clutch plate', stock: 9 },
      { name: 'Piston', stock: 16 },
      { name: 'Engine oil filter', stock: 22 }
    ]
  }
]

const readData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

let requests = readData('sparelink_requests', [
  {
    id: 1001,
    part: 'Brake pads',
    quantity: 4,
    location: 'Nagpur',
    urgency: 'Urgent',
    supplier: 'QuickFix Components',
    status: 'Pending',
    created: new Date().toLocaleString()
  },
  {
    id: 1002,
    part: 'Truck tyre',
    quantity: 2,
    location: 'Pune',
    urgency: 'Normal',
    supplier: 'RoadReady Supplies',
    status: 'Accepted',
    created: new Date().toLocaleString()
  }
])

let notifications = readData('sparelink_notifications', [
  'Welcome to SpareLink! Your demo is ready.'
])

let activeTab = 'suppliers'

function saveData() {
  localStorage.setItem('sparelink_requests', JSON.stringify(requests))
  localStorage.setItem('sparelink_notifications', JSON.stringify(notifications))
}

function notify(message) {
  notifications.unshift(message)
  saveData()
  render()
}

function render() {
  const app = document.querySelector('#app')

  app.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <div class="brand-icon">S</div>
        <div>
          <h1>SpareLink</h1>
          <p>Emergency spare parts connection</p>
        </div>
      </div>
      <div class="demo-label">DEMO VERSION</div>
    </header>

    <div class="layout">
      <aside class="sidebar">
        <p class="menu-heading">MAIN MENU</p>
        <button class="nav-btn ${activeTab === 'suppliers' ? 'active' : ''}" data-tab="suppliers">🔎 Find Suppliers</button>
        <button class="nav-btn ${activeTab === 'request' ? 'active' : ''}" data-tab="request">📝 New Request</button>
        <button class="nav-btn ${activeTab === 'manage' ? 'active' : ''}" data-tab="manage">📦 Manage Requests</button>
        <button class="nav-btn ${activeTab === 'tracking' ? 'active' : ''}" data-tab="tracking">🚚 Order Tracking</button>
        <button class="nav-btn ${activeTab === 'notifications' ? 'active' : ''}" data-tab="notifications">🔔 Notifications <span class="count">${notifications.length}</span></button>
        <div class="sidebar-note">
          <strong>SpareLink</strong>
          <p>Connecting vehicle owners with spare-part suppliers.</p>
        </div>
      </aside>

      <main class="main-content">
        ${renderPage()}
      </main>
    </div>

    <footer>SpareLink · Supplier & Request Management · Academic Project Demo</footer>
  `

  document.querySelectorAll('[data-tab]').forEach(button => {
    button.addEventListener('click', () => {
      activeTab = button.dataset.tab
      render()
    })
  })

  attachPageEvents()
}

function renderPage() {
  if (activeTab === 'suppliers') return suppliersPage()
  if (activeTab === 'request') return requestPage()
  if (activeTab === 'manage') return managePage()
  if (activeTab === 'tracking') return trackingPage()
  if (activeTab === 'notifications') return notificationsPage()
  return ''
}

function suppliersPage() {
  return `
    <div class="page-heading">
      <div>
        <p class="eyebrow">SUPPLIER DIRECTORY</p>
        <h2>Find Spare Part Suppliers</h2>
        <p class="subheading">Search suppliers by name, location, category or available part.</p>
      </div>
      <button class="primary-btn" data-go="request">+ Create Request</button>
    </div>

    <div class="search-panel">
      <input id="supplierSearch" placeholder="Search supplier or spare part..." />
      <select id="locationFilter">
        <option value="">All locations</option>
        <option>Nagpur</option>
        <option>Pune</option>
        <option>Mumbai</option>
        <option>Nashik</option>
      </select>
    </div>

    <div class="section-title">
      <h3>Available Suppliers</h3>
      <span>${defaultSuppliers.length} suppliers listed</span>
    </div>

    <div class="supplier-grid" id="supplierList">
      ${supplierCards(defaultSuppliers)}
    </div>
  `
}

function supplierCards(list) {
  if (!list.length) {
    return `<p class="empty-state">No suppliers found. Try another search.</p>`
  }

  return list.map(supplier => `
    <article class="supplier-card">
      <div class="supplier-top">
        <div class="supplier-avatar">${supplier.name.charAt(0)}</div>
        <span class="available">● Available</span>
      </div>

      <h3>${supplier.name}</h3>

      <p class="supplier-category">${supplier.category}</p>

      <p class="supplier-info">📍 ${supplier.location}</p>
      <p class="supplier-info">📞 ${supplier.phone}</p>

      <div class="parts-list">
        ${supplier.parts.map(part => `
          <span>
            ${part.name} – ${part.stock} units
          </span>
        `).join('')}
      </div>

      <button
        class="primary-btn full-btn"
        data-select-supplier="${supplier.name}">
        Send Request
      </button>
    </article>
  `).join('')
}

function requestPage() {
  return `
    <div class="page-heading">
      <div>
        <p class="eyebrow">REQUEST MANAGEMENT</p>
        <h2>Create Spare Part Request</h2>
        <p class="subheading">Submit an urgent request for the spare part you need.</p>
      </div>
    </div>

    <form id="requestForm" class="form-card">
      <div class="form-grid">
        <label>
          Spare Part Name *
          <input name="part" required placeholder="e.g. Brake pads" />
        </label>
        <label>
          Quantity *
          <input name="quantity" type="number" min="1" required placeholder="Enter quantity" />
        </label>
        <label>
          Your Location *
          <input name="location" required placeholder="e.g. Nagpur" />
        </label>
        <label>
          Select Supplier
          <select name="supplier">
            <option value="">Any available supplier</option>
            ${defaultSuppliers.map(s => `<option>${s.name}</option>`).join('')}
          </select>
        </label>
        <label class="full-field">
          Urgency Level *
          <select name="urgency" required>
            <option value="Normal">Normal</option>
            <option value="Urgent">Urgent</option>
            <option value="Critical">Critical</option>
          </select>
        </label>
        <label class="full-field">
          Additional Details
          <textarea name="details" rows="4" placeholder="Describe the part or any special requirements..."></textarea>
        </label>
      </div>
      <button class="primary-btn submit-btn" type="submit">Submit Spare Part Request</button>
    </form>
  `
}

function statusClass(status) {
  return status.toLowerCase()
}

function managePage() {
  return `
    <div class="page-heading">
      <div>
        <p class="eyebrow">SUPPLIER RESPONSE</p>
        <h2>Manage Spare Part Requests</h2>
        <p class="subheading">Accept or reject incoming requests in this demo.</p>
      </div>
    </div>

    <div class="request-list">
      ${requests.length ? requests.map(request => `
        <article class="request-card">
          <div class="request-main">
            <div>
              <span class="status ${statusClass(request.status)}">${request.status}</span>
              <h3>${request.part}</h3>
              <p>${request.quantity} unit(s) · ${request.location} · ${request.urgency}</p>
              <p class="muted">Supplier: ${request.supplier || 'Any available supplier'}</p>
              <p class="muted">Created: ${request.created}</p>
            </div>
            <div class="request-actions">
              ${request.status === 'Pending' ? `
                <button class="accept-btn" data-action="Accepted" data-id="${request.id}">Accept</button>
                <button class="reject-btn" data-action="Rejected" data-id="${request.id}">Reject</button>
              ` : `<span class="muted">Response recorded</span>`}
            </div>
          </div>
        </article>
      `).join('') : `<p class="empty-state">No requests have been submitted yet.</p>`}
    </div>
  `
}

function trackingPage() {
  const trackable = requests.filter(r => r.status === 'Accepted')

  return `
    <div class="page-heading">
      <div>
        <p class="eyebrow">ORDER STATUS</p>
        <h2>Order Tracking</h2>
        <p class="subheading">View the current status of accepted spare-part requests.</p>
      </div>
    </div>

    <div class="request-list">
      ${trackable.length ? trackable.map(request => `
        <article class="tracking-card">
          <div>
            <span class="status accepted">Accepted</span>
            <h3>${request.part}</h3>
            <p>${request.quantity} unit(s) · ${request.location}</p>
            <p class="muted">Supplier: ${request.supplier || 'Not assigned'}</p>
            <div class="progress-track"><div class="progress-fill"></div></div>
            <p class="progress-label">Request accepted by supplier</p>
          </div>
        </article>
      `).join('') : `<p class="empty-state">No accepted orders to track yet. Accept a request first.</p>`}
    </div>
  `
}

function notificationsPage() {
  return `
    <div class="page-heading">
      <div>
        <p class="eyebrow">UPDATES</p>
        <h2>Notifications</h2>
        <p class="subheading">Updates about your spare-part requests.</p>
      </div>
      <button class="secondary-btn" id="clearNotifications">Clear All</button>
    </div>

    <div class="notification-list">
      ${notifications.length ? notifications.map((message, index) => `
        <div class="notification-item">
          <div class="notification-icon">🔔</div>
          <div>
            <strong>SpareLink Update</strong>
            <p>${message}</p>
          </div>
        </div>
      `).join('') : `<p class="empty-state">No notifications right now.</p>`}
    </div>
  `
}

function attachPageEvents() {
  const search = document.querySelector('#supplierSearch')
  const location = document.querySelector('#locationFilter')

  function filterSuppliers() {
    if (!search || !location) return
    const term = search.value.toLowerCase()
    const place = location.value.toLowerCase()

    const filtered = defaultSuppliers.filter(supplier => {
      const partNames = supplier.parts.map(part => part.name)

const text = [
  supplier.name,
  supplier.category,
  supplier.location,
  ...partNames
].join(' ').toLowerCase()
      return text.includes(term) && (!place || supplier.location.toLowerCase() === place)
    })

    document.querySelector('#supplierList').innerHTML = supplierCards(filtered)
    attachSupplierButtons()
  }

  if (search) search.addEventListener('input', filterSuppliers)
  if (location) location.addEventListener('change', filterSuppliers)

  attachSupplierButtons()

  document.querySelectorAll('[data-go="request"]').forEach(button => {
    button.addEventListener('click', () => {
      activeTab = 'request'
      render()
    })
  })

  const form = document.querySelector('#requestForm')
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault()
      const data = new FormData(form)

      const request = {
        id: Date.now(),
        part: data.get('part'),
        quantity: Number(data.get('quantity')),
        location: data.get('location'),
        supplier: data.get('supplier'),
        urgency: data.get('urgency'),
        details: data.get('details'),
        status: 'Pending',
        created: new Date().toLocaleString()
      }

      requests.unshift(request)
      saveData()
      notify(`New request created for ${request.part}.`)
      activeTab = 'manage'
      render()
    })
  }

  document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.id)
      const status = button.dataset.action
      const request = requests.find(item => item.id === id)

      if (!request) return
      request.status = status
      saveData()
      notify(`Request for ${request.part} was ${status.toLowerCase()}.`)
    })
  })

  const clearButton = document.querySelector('#clearNotifications')
  if (clearButton) {
    clearButton.addEventListener('click', () => {
      notifications = []
      saveData()
      render()
    })
  }
}

function attachSupplierButtons() {
  document.querySelectorAll('[data-select-supplier]').forEach(button => {
    button.addEventListener('click', () => {
      const supplier = button.dataset.selectSupplier
      activeTab = 'request'
      render()
      const supplierSelect = document.querySelector('select[name="supplier"]')
      if (supplierSelect) supplierSelect.value = supplier
    })
  })
}

render()