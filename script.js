let extensions = [];
let extention_cards = document.getElementById('extention_cards');
let currentFilter = 'all';

// Render extension cards based on filter
function renderCards(filter = 'all') {
    extention_cards.innerHTML = '';
    extensions.forEach((extension, index) => {
        if (
            filter === 'all' ||
            (filter === 'active' && extension.isActive) ||
            (filter === 'inactive' && !extension.isActive)
        ) {
            extention_cards.insertAdjacentHTML('beforeend', `
                <div class="extention_card">
                  <div class="extention_card_info">
                    <img src="${extension.logo}" alt="${extension.name} Logo" />
                    <div>
                        <h2>${extension.name}</h2>
                        <p>${extension.description}</p>
                    </div>
                  </div>
                  <div class="extention_card_actions">
                    <div>
                        <button class="remove_btn">Remove</button>
                    </div>
                    <div>
                        <button class="active_statBtn" onclick="changeStatus(${index})">
                            <p id="status-${index}">${extension.isActive ? "Active" : "Inactive"}</p>
                        </button>
                    </div>
                  </div>
                </div>
            `);
        }
    });
}

// Fetch data and render cards
fetch('./data.json')
  .then(res => res.json())
  .then(data => {
    extensions = data;
    renderCards();
  });

// Toggle extension active/inactive status
function changeStatus(index) {
    extensions[index].isActive = !extensions[index].isActive;
    renderCards(currentFilter);
}

// Event delegation for remove and filter buttons
document.addEventListener('click', function(e) {
    // Remove card
    if (e.target.classList.contains('remove_btn')) {
        const card = e.target.closest('.extention_card');
        if (card) {
            const cardIndex = Array.from(extention_cards.children).indexOf(card);
            extensions.splice(cardIndex, 1);
            renderCards(currentFilter);
        }
    }

    // Filter buttons
    if (e.target.id === 'all_btn') {
        currentFilter = 'all';
        renderCards('all');
        setActiveBtn('all_btn');
    }
    if (e.target.id === 'active_btn') {
        currentFilter = 'active';
        renderCards('active');
        setActiveBtn('active_btn');
    }
    if (e.target.id === 'inactive_btn') {
        currentFilter = 'inactive';
        renderCards('inactive');
        setActiveBtn('inactive_btn');
    }
});

function setActiveBtn(activeId) {
    document.querySelectorAll('.header_filter_btns button').forEach(btn => {
        btn.classList.remove('active_btn');
    });
    document.getElementById(activeId).classList.add('active_btn');
}

const themeToggle = document.querySelector('.theme_toggle .light_mode_toggle');
themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}
