// js/navigation.js
let isDetailPageActive = false;

// Cache to store loaded content so we don't fetch multiple times
const contentCache = {};

// Function to load HTML content from external file
async function loadDetailContent(pageId, filePath) {
    // Return cached content if available
    if (contentCache[pageId]) {
        return contentCache[pageId];
    }
    
    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const html = await response.text();
        contentCache[pageId] = html; // Cache the content
        return html;
    } catch (error) {
        console.error('Error loading detail page:', error);
        return `<div class="detail-content"><div class="step"><h3>Error Loading Content</h3><p>Could not load ${filePath}. Please make sure the file exists.</p></div></div>`;
    }
}

// Function to show detail page
async function showDetail(pageId) {
    isDetailPageActive = true;
    
    // Map pageId to file path
    const fileMap = {
        'lab-detail-1': 'labs/lab-detail-1.html',
        'lab-detail-2': 'labs/lab-detail-2.html',
        'lab-detail-3': 'labs/lab-detail-3.html',
        'lab-detail-4': 'labs/lab-detail-4.html',
        'lab-detail-5': 'labs/lab-detail-5.html',
        'lab-detail-6': 'labs/lab-detail-6.html',
        'lab-detail-7': 'labs/lab-detail-7.html',
        'lab-detail-8': 'labs/lab-detail-8.html',
        'lab-detail-9': 'labs/lab-detail-9.html',
        'lab-detail-10': 'labs/lab-detail-10.html',
        // 'lab-detail-11': 'labs/lab-detail-11.html',
        'lab-detail-12': 'labs/lab-detail-12.html',
        'lab-detail-13': 'labs/lab-detail-13.html',
        'lab-detail-14': 'labs/lab-detail-14.html',
        'writeup-detail-1': 'writeup/writeup-detail-1.html',
        'writeup-detail-2': 'writeup/writeup-detail-2.html',
        'tool-detail-1': 'tools/tool-detail-1.html',
        'tool-detail-2': 'tools/tool-detail-2.html',
        'tool-detail-3': 'tools/tool-detail-3.html',
        'tool-detail-4': 'tools/tool-detail-4.html',
    };
    
    // Hide all sections
    document.querySelectorAll('section').forEach(el => {
        el.style.display = 'none';
    });
    
    // Hide all detail pages first
    document.querySelectorAll('.detail-page').forEach(el => {
        el.style.display = 'none';
    });
    
    // Show the selected detail page container
    const detailPage = document.getElementById(pageId);
    if (detailPage) {
        detailPage.style.display = 'block';
        
        // Check if we need to load content
        if (detailPage.children.length === 0 && fileMap[pageId]) {
            // Show loading indicator
            detailPage.innerHTML = '<div class="detail-content"><div class="step"><h3>Loading...</h3></div></div>';
            
            // Load the content
            const content = await loadDetailContent(pageId, fileMap[pageId]);
            detailPage.innerHTML = content;
            
            // Re-attach back button event listeners
            detailPage.querySelectorAll('.back-button').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    hideDetail();
                });
            });
        }
    }
    
    // Update the URL hash so this detail page can be shared / linked directly
    if (history.replaceState) {
        history.replaceState(null, '', '#' + pageId);
    } else {
        window.location.hash = pageId;
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Function to hide detail page and show main content
function hideDetail() {
    isDetailPageActive = false;
    
    // Hide all detail pages
    document.querySelectorAll('.detail-page').forEach(el => {
        el.style.display = 'none';
    });
    
    // Show all sections
    document.querySelectorAll('section').forEach(el => {
        el.style.display = 'block';
    });
    
    // Clear the detail hash from the URL
    if (history.replaceState) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Setup navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Setup nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // If we're on a detail page, hide it first
            if (isDetailPageActive) {
                hideDetail();
                
                // Small delay to ensure sections are visible before scrolling
                setTimeout(() => {
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 100);
            } else {
                // Regular smooth scroll
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Setup lab cards
    document.querySelectorAll('.lab-card, .writeup-card, .tool-card').forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const detailId = this.getAttribute('data-detail');
            showDetail(detailId);
        });
    });

    // Deep-link support: if the URL already points at a detail page, open it directly
    const initialHash = window.location.hash.substring(1);
    if (initialHash) {
        const target = document.getElementById(initialHash);
        if (target && target.classList.contains('detail-page')) {
            showDetail(initialHash);
        }
    }
});

// Certificate Modal setup
document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("modalImage");
    const placeholder = document.getElementById("modalPlaceholder");
    const closeBtn = document.querySelector(".close-btn");

    if (!modal) return;

    document.querySelectorAll(".cert-item").forEach(card => {
        card.addEventListener("click", () => {
            const imagePath = card.getAttribute("data-image");

            modal.style.display = "flex";
            modalImg.src = imagePath;

            modalImg.onload = function () {
                modalImg.style.display = "block";
                placeholder.style.display = "none";
            };

            modalImg.onerror = function () {
                modalImg.style.display = "none";
                placeholder.style.display = "block";
            };
        });
    });

    closeBtn.addEventListener("click", function () {
        modal.style.display = "none";
    });

    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            modal.style.display = "none";
        }
    });
});