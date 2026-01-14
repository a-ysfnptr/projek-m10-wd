// Main JavaScript for Customer Pages

document.addEventListener('DOMContentLoaded', function() {
    // Load featured rooms on homepage
    if (document.getElementById('featuredRooms')) {
        loadFeaturedRooms();
    }
    
    // Load facilities on homepage
    if (document.getElementById('facilitiesList')) {
        loadFacilities();
    }
});

function loadFeaturedRooms() {
    const rooms = DataManager.getRooms();
    const container = document.getElementById('featuredRooms');
    
    rooms.forEach(room => {
        const roomCard = document.createElement('div');
        roomCard.className = 'card';
        
        const amenitiesList = room.amenities.slice(0, 3).map(a => `<li>${escapeHtml(a)}</li>`).join('');
        
        roomCard.innerHTML = `
            <img src="${room.image}" alt="${escapeHtml(room.type)}" class="card-image">
            <div class="card-content">
                <h3 class="card-title">${escapeHtml(room.type)}</h3>
                <p class="card-price">Rp ${room.price.toLocaleString('id-ID')}</p>
                <p class="card-description">${escapeHtml(room.description)}</p>
                <ul class="card-features">
                    ${amenitiesList}
                </ul>
                <a href="rooms.html" class="btn btn-primary" style="width: 100%; text-align: center;">
                    Lihat Detail
                </a>
            </div>
        `;
        
        container.appendChild(roomCard);
    });
}

function loadFacilities() {
    const facilities = DataManager.getFacilities();
    const container = document.getElementById('facilitiesList');
    
    facilities.forEach(facility => {
        if (facility.status === 'active') {
            const facilityCard = document.createElement('div');
            facilityCard.className = 'card';
            
            facilityCard.innerHTML = `
                <img src="${facility.image}" alt="${escapeHtml(facility.name)}" class="card-image">
                <div class="card-content">
                    <h3 class="card-title">${escapeHtml(facility.name)}</h3>
                    <p class="card-description">${escapeHtml(facility.description)}</p>
                    <p style="color: var(--text-gray); margin-top: 1rem;">
                        <strong>Jam Operasional:</strong> ${facility.hours}
                    </p>
                </div>
            `;
            
            container.appendChild(facilityCard);
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});