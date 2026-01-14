// Mock Data untuk Website Hotel (Simulasi Database)

// Data Kamar Hotel
const roomsData = [
    {
        id: 1,
        type: 'Standard Room',
        price: 500000,
        capacity: 2,
        size: '25m²',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/7a5a06fa-a38f-446f-b409-6125efed25cc.png',
        description: 'Kamar nyaman dengan fasilitas lengkap untuk 2 orang',
        amenities: ['AC', 'TV LED', 'WiFi Gratis', 'Kamar Mandi Dalam', 'Air Panas'],
        available: true
    },
    {
        id: 2,
        type: 'Deluxe Room',
        price: 850000,
        capacity: 2,
        size: '35m²',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/ceb31c33-8f11-4403-9b97-7d40e5d72cb2.png',
        description: 'Kamar mewah dengan pemandangan kota dan furniture berkualitas',
        amenities: ['AC', 'TV LED 43"', 'WiFi Gratis', 'Mini Bar', 'Bathtub', 'Balkon'],
        available: true
    },
    {
        id: 3,
        type: 'Suite Room',
        price: 1500000,
        capacity: 4,
        size: '55m²',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/6cbb3ea2-3f92-470e-be0f-f72e5a61702f.png',
        description: 'Suite luas dengan ruang tamu terpisah dan fasilitas premium',
        amenities: ['AC', 'TV LED 55"', 'WiFi Gratis', 'Mini Bar', 'Jacuzzi', 'Ruang Tamu', 'Dapur Kecil'],
        available: true
    }
];

// Data Fasilitas Hotel
const facilitiesData = [
    {
        id: 1,
        name: 'Kolam Renang',
        description: 'Kolam renang outdoor dengan pemandangan tropis',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/6d13783a-49f0-441a-991f-f1479018377d.png',
        hours: '06:00 - 22:00',
        status: 'active'
    },
    {
        id: 2,
        name: 'Restaurant',
        description: 'Restaurant dengan menu internasional dan lokal',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/325cb8c1-9ec9-480f-90ff-149bcdb6aa25.png',
        hours: '06:00 - 23:00',
        status: 'active'
    },
    {
        id: 3,
        name: 'Fitness Center',
        description: 'Gym modern dengan peralatan lengkap',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/e694849e-0775-48ad-888b-782118c73c55.png',
        hours: '05:00 - 23:00',
        status: 'active'
    },
    {
        id: 4,
        name: 'Spa & Wellness',
        description: 'Spa dengan berbagai treatment relaksasi',
        image: 'https://mgx-backend-cdn.metadl.com/generate/images/906432/2026-01-14/e572b390-9804-4ff9-a882-8306693b98f0.png',
        hours: '09:00 - 21:00',
        status: 'active'
    }
];

// Inisialisasi LocalStorage
function initializeData() {
    if (!localStorage.getItem('hotelRooms')) {
        localStorage.setItem('hotelRooms', JSON.stringify(roomsData));
    }
    if (!localStorage.getItem('hotelFacilities')) {
        localStorage.setItem('hotelFacilities', JSON.stringify(facilitiesData));
    }
    if (!localStorage.getItem('hotelBookings')) {
        localStorage.setItem('hotelBookings', JSON.stringify([]));
    }
    if (!localStorage.getItem('adminCredentials')) {
        // Default admin: username=admin, password=admin123 (hashed)
        localStorage.setItem('adminCredentials', JSON.stringify({
            username: 'admin',
            password: simpleHash('admin123')
        }));
    }
}

// Simple Hash Function (untuk demo saja)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

// CSRF Token Generator
function generateCSRFToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Fungsi Helper untuk Data Management
const DataManager = {
    getRooms: () => JSON.parse(localStorage.getItem('hotelRooms') || '[]'),
    setRooms: (rooms) => localStorage.setItem('hotelRooms', JSON.stringify(rooms)),
    
    getFacilities: () => JSON.parse(localStorage.getItem('hotelFacilities') || '[]'),
    setFacilities: (facilities) => localStorage.setItem('hotelFacilities', JSON.stringify(facilities)),
    
    getBookings: () => JSON.parse(localStorage.getItem('hotelBookings') || '[]'),
    setBookings: (bookings) => localStorage.setItem('hotelBookings', JSON.stringify(bookings)),
    
    addBooking: (booking) => {
        const bookings = DataManager.getBookings();
        booking.id = Date.now();
        booking.createdAt = new Date().toISOString();
        bookings.push(booking);
        DataManager.setBookings(bookings);
        return booking;
    },
    
    getBookingsByCustomer: (customerEmail) => {
        return DataManager.getBookings().filter(b => b.customerEmail === customerEmail);
    }
};

// Initialize data saat page load
if (typeof window !== 'undefined') {
    initializeData();
}