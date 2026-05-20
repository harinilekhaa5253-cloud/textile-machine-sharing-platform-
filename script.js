document.addEventListener('DOMContentLoaded', () => {
    // Navigation logic
    const navLinks = document.querySelectorAll('[data-page]');
    const pages = document.querySelectorAll('.page');

    function navigateTo(pageId) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            if(link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Show active page, hide others
        pages.forEach(page => {
            if (page.id === pageId) {
                page.classList.add('active');
            } else {
                page.classList.remove('active');
            }
        });
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    // Attach click events to all elements with data-page attribute
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            navigateTo(pageId);
        });
    });

    // Handle dashboard sidebar tabs
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if(link.hasAttribute('data-tab')) {
                e.preventDefault();
                // Update active link state
                const siblings = link.closest('.sidebar-menu').querySelectorAll('.sidebar-link');
                siblings.forEach(s => s.classList.remove('active'));
                link.classList.add('active');
                
                // Show corresponding tab pane
                const tabId = link.getAttribute('data-tab');
                const dashboardContent = link.closest('.dashboard-layout').querySelector('.dashboard-content');
                const panes = dashboardContent.querySelectorAll('.tab-pane');
                
                panes.forEach(pane => {
                    if(pane.id === tabId) {
                        pane.classList.add('active');
                    } else {
                        pane.classList.remove('active');
                    }
                });
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking actions
        const actionBtns = navMenu.querySelectorAll('.btn');
        actionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
});

// Booking Modal Logic
const modalOverlay = document.getElementById('booking-modal');
const modalMachineName = document.getElementById('modal-machine-name');
const modalRateSpan = document.getElementById('modal-rate');
const modalTotalSpan = document.getElementById('modal-total');
const startTimeInput = document.getElementById('booking-start');
const endTimeInput = document.getElementById('booking-end');

let currentRate = 0;

function calculateTotal() {
    const start = startTimeInput.value;
    const end = endTimeInput.value;
    
    if (start && end && currentRate > 0) {
        const [startHours, startMinutes] = start.split(':').map(Number);
        const [endHours, endMinutes] = end.split(':').map(Number);
        
        let startTotal = startHours + (startMinutes / 60);
        let endTotal = endHours + (endMinutes / 60);
        
        let duration = endTotal - startTotal;
        if (duration < 0) duration += 24; // Handle overnight bookings if applicable
        
        const total = duration * currentRate;
        modalTotalSpan.textContent = `₹${total.toFixed(2)}`;
    } else {
        modalTotalSpan.textContent = '₹0.00';
    }
}

// Add listeners to time inputs to update total
startTimeInput.addEventListener('change', calculateTotal);
endTimeInput.addEventListener('change', calculateTotal);

function openBookingModal(machineName, rate = 0) {
    currentRate = rate;
    modalMachineName.textContent = `Booking: ${machineName}`;
    modalRateSpan.textContent = `₹${rate}/hr`;
    
    // Reset inputs and total
    startTimeInput.value = '';
    endTimeInput.value = '';
    calculateTotal();
    
    modalOverlay.classList.add('active');
}

function closeBookingModal() {
    modalOverlay.classList.remove('active');
}

function handleBooking(event) {
    event.preventDefault();
    // Simulate booking process
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Processing Payment...';
    btn.style.opacity = '0.8';
    
    setTimeout(() => {
        btn.textContent = 'Booking Confirmed!';
        btn.style.backgroundColor = '#166534'; // Success green
        
        setTimeout(() => {
            closeBookingModal();
            // Reset button
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.opacity = '1';
            
            // Optionally redirect to manufacturer dashboard
            document.querySelector('[data-page="mfg-dashboard"]').click();
        }, 1500);
    }, 1500);
}

// Close modals when clicking outside
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeBookingModal();
    }
});

// Add Machine Modal Logic
const addMachineModal = document.getElementById('add-machine-modal');

function openAddMachineModal() {
    addMachineModal.classList.add('active');
}

function closeAddMachineModal() {
    addMachineModal.classList.remove('active');
}

function handleAddMachine(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Listing...';
    btn.style.opacity = '0.8';
    
    setTimeout(() => {
        btn.textContent = 'Machine Listed!';
        btn.style.backgroundColor = '#166534';
        
        setTimeout(() => {
            closeAddMachineModal();
            event.target.reset(); // Reset form
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.opacity = '1';
        }, 1500);
    }, 1000);
}

// Close add machine modal when clicking outside
addMachineModal.addEventListener('click', (e) => {
    if (e.target === addMachineModal) {
        closeAddMachineModal();
    }
});

// Table Action Logic
function updateStatus(button, newStatus, newClass) {
    const row = button.closest('tr');
    const badge = row.querySelector('.status-badge');
    badge.textContent = newStatus;
    
    // Remove all possible status classes
    badge.classList.remove('status-pending', 'status-active', 'status-rejected');
    // Add the new one
    badge.classList.add(newClass);
    
    // Optionally disable buttons after action
    const actionsCell = button.closest('td');
    actionsCell.innerHTML = `<span class="text-secondary" style="font-size: 0.875rem;">Action Completed</span>`;
}
