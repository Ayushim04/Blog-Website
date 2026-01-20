// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        html.classList.add('dark-mode');
        updateThemeIcon(true);
    }
    
    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark-mode');
        const isDarkMode = html.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        updateThemeIcon(isDarkMode);
    });
    
    function updateThemeIcon(isDark) {
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
    
    // Header Hide/Show on Scroll
    const header = document.querySelector('.site-header');
    let lastScrollTop = 0;
    let isHeaderVisible = true;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Show header when at the top
        if (currentScroll <= 50) {
            if (!isHeaderVisible) {
                header.classList.remove('hide-header');
                isHeaderVisible = true;
            }
            return;
        }
        
        // Hide header when scrolling down
        if (currentScroll > lastScrollTop && isHeaderVisible) {
            header.classList.add('hide-header');
            isHeaderVisible = false;
        }
        // Show header when scrolling up
        else if (currentScroll < lastScrollTop && !isHeaderVisible) {
            header.classList.remove('hide-header');
            isHeaderVisible = true;
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    });
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Active Navigation Link
    const navLinks = document.querySelectorAll('.nav-link');
    const posts = document.querySelectorAll('.post');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        posts.forEach(post => {
            const postTop = post.offsetTop;
            const postHeight = post.clientHeight;
            if (pageYOffset >= postTop - 200) {
                current = post.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Load comments from localStorage
    loadAllComments();
});

// Handle adding comments
function addComment(event, postId) {
    event.preventDefault();

    const form = event.target;
    const name = form.name.value.trim();
    const message = form.message.value.trim();

    if (!name || !message) {
        alert('Please fill in all fields');
        return;
    }

    const list = document.getElementById(`comments-${postId}`);
    const timestamp = new Date().toLocaleString();
    
    // Create comment element
    const li = document.createElement('li');
    li.innerHTML = `<span class="comment-author">${escapeHtml(name)}:</span> ${escapeHtml(message)} <span class="comment-time">${timestamp}</span>`;

    list.appendChild(li);
    
    // Save comment to localStorage
    saveComment(postId, name, message, timestamp);

    form.reset();
    
    // Show success message
    showNotification('Comment added successfully!', 'success');
}

// Save comment to localStorage
function saveComment(postId, name, message, timestamp) {
    const comments = JSON.parse(localStorage.getItem(`comments-${postId}`) || '[]');
    comments.push({ name, message, timestamp });
    localStorage.setItem(`comments-${postId}`, JSON.stringify(comments));
}

// Load comments from localStorage
function loadAllComments() {
    const postIds = ['post1', 'post2', 'post3'];
    
    postIds.forEach(postId => {
        const comments = JSON.parse(localStorage.getItem(`comments-${postId}`) || '[]');
        const list = document.getElementById(`comments-${postId}`);
        
        comments.forEach(comment => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="comment-author">${escapeHtml(comment.name)}:</span> ${escapeHtml(comment.message)} <span class="comment-time">${comment.timestamp}</span>`;
            list.appendChild(li);
        });
    });
}

// Search/filter for posts
function searchPosts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const posts = document.querySelectorAll('.post');
    let foundCount = 0;

    posts.forEach(post => {
        const title = post.getAttribute('data-title').toLowerCase();
        const content = post.textContent.toLowerCase();
        
        if (title.includes(query) || content.includes(query) || query === "") {
            post.style.display = 'block';
            foundCount++;
        } else {
            post.style.display = 'none';
        }
    });
    
    if (query && foundCount === 0) {
        showNotification('No posts found matching your search', 'info');
    }
}

// Real-time search as user types
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', searchPosts);
});

// Utility function to escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10b981' : '#2563eb'};
        color: white;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);
