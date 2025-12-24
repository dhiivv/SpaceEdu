// Missions page functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Missions page loading...');
    
    // Filter missions
    const filterButtons = document.querySelectorAll('.filter-btn');
    const missionCards = document.querySelectorAll('.mission-card');
    
    console.log('Found filter buttons:', filterButtons.length);
    console.log('Found mission cards:', missionCards.length);

    // Initially show all cards
    missionCards.forEach(card => {
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.display = 'block';
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Filter clicked:', button.getAttribute('data-filter'));
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            // Filter cards
            missionCards.forEach(card => {
                const status = card.getAttribute('data-status');
                console.log('Card status:', status, 'Filter:', filter);
                
                if (filter === 'all' || status === filter) {
                    // Show card
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    // Hide card
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    console.log('Missions page initialized');
});
