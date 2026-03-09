

document.addEventListener('DOMContentLoaded', () => {
    initHome();
});

function initHome() {
    renderCategories();
    renderFeaturedDoctors();
    renderReviews();
}

function renderCategories() {
    const grid = document.getElementById('category-grid');
    if (!grid) return;

    grid.innerHTML = categories.map(cat => `
        <a href="pages/find-doctors.html?speciality=${cat.id}" class="category-card">
            <span class="category-icon">${cat.icon}</span>
            <h3>${cat.name}</h3>
        </a>
    `).join('');
}

function renderFeaturedDoctors() {
    const grid = document.getElementById('featured-doctors');
    if (!grid) return;

    // Show first 4 doctors as featured
    const featured = doctors.slice(0, 4);

    grid.innerHTML = featured.map(doc => `
        <div class="doctor-card">
            <div class="doctor-img">
                <img src="${doc.image}" alt="${doc.name}" loading="lazy">
            </div>
            <div class="doctor-info">
                <span class="doctor-speciality">${doc.speciality}</span>
                <h3 class="doctor-name">${doc.name}</h3>
                <div class="doctor-meta">
                    <span>⭐ ${doc.rating.toFixed(1)}</span>
                    <span>Exp: ${doc.experience} Years</span>
                </div>
                <div class="doctor-meta">
                    <span>Fee: Rs. ${doc.fee}</span>
                </div>
                <a href="pages/doctor-profile.html?id=${doc.id}" class="btn btn-primary" style="width: 100%">View Profile</a>
            </div>
        </div>
    `).join('');
}

function renderReviews() {
    const container = document.getElementById('patient-reviews');
    if (!container) return;

    container.innerHTML = `
        <div class="reviews-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
            ${reviews.map(rev => `
                <div class="review-card" style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border: 1px solid #eee;">
                    <div style="color: #ffb703; margin-bottom: 1rem;">
                        ${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}
                    </div>
                    <p style="font-style: italic; margin-bottom: 1.5rem; color: #444;">"${rev.text}"</p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <strong style="color: #0077b6;">${rev.name}</strong>
                        <span style="font-size: 0.8rem; color: #999;">${rev.date}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}
