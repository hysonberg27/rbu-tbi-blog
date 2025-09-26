let uploadedImage = null;

function openModal() {
    document.getElementById('postModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('postModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('blogForm').reset();
    document.getElementById('imagePreview').style.display = 'none';
    uploadedImage = null;
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedImage = e.target.result;
            const preview = document.getElementById('imagePreview');
            preview.src = uploadedImage;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// Drag and drop functionality
const imageUpload = document.querySelector('.image-upload');

imageUpload.addEventListener('dragover', function(e) {
    e.preventDefault();
    this.classList.add('dragover');
});

imageUpload.addEventListener('dragleave', function(e) {
    e.preventDefault();
    this.classList.remove('dragover');
});

imageUpload.addEventListener('drop', function(e) {
    e.preventDefault();
    this.classList.remove('dragover');

    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
        const file = files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedImage = e.target.result;
            const preview = document.getElementById('imagePreview');
            preview.src = uploadedImage;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

function handleSubmit(event) {
    event.preventDefault();

    const title = document.getElementById('blogTitle').value;
    const category = document.getElementById('blogCategory').value;
    const excerpt = document.getElementById('blogExcerpt').value;
    const content = document.getElementById('blogContent').value;

    // Create the blog post element
    const blogPost = document.createElement('article');
    blogPost.className = 'blog-post user-post';
    
    // Store the image data with the blog post element
    blogPost.dataset.image = uploadedImage || '';
    
    const imageHtml = uploadedImage 
        ? `<img src="${uploadedImage}" alt="${title}">`
        : `<svg width="100%" height="200" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
             <rect width="300" height="200" fill="#e9ecef"/>
             <circle cx="150" cy="100" r="30" fill="#8B0000" opacity="0.3"/>
             <text x="150" y="105" text-anchor="middle" fill="#666" font-size="14">No Image</text>
           </svg>`;
    
    blogPost.innerHTML = `
        <div class="blog-post-image">
            ${imageHtml}
        </div>
        <div class="blog-post-content">
            <span class="blog-post-category">${category}</span>
            <h3 class="blog-post-title">${title}</h3>
            <p class="blog-post-excerpt">${excerpt}</p>
            <a href="#" class="read-more">Read More</a>
        </div>
    `;
    
    // Add event listener to the Read More link
    const readMoreLink = blogPost.querySelector('.read-more');
    readMoreLink.addEventListener('click', function(e) {
        e.preventDefault();
        showFullPost(title, content, blogPost.dataset.image);
    });

    // Add to the beginning of blog posts
    const blogPosts = document.getElementById('blogPosts');
    blogPosts.insertBefore(blogPost, blogPosts.firstChild);

    // Show success message
    alert(`Blog post "${title}" has been published successfully!`);

    // Reset form and close modal
    closeModal();
}

function showFullPost(title, content, image) {
    // Populate the full post modal with content
    document.getElementById('fullPostTitle').textContent = title;
    document.getElementById('fullPostContent').textContent = content;
    
    // Handle image display
    const imageContainer = document.getElementById('fullPostImage');
    if (image && image.trim() !== '') {
        imageContainer.innerHTML = `<img src="${image}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onload="this.style.opacity=1; this.classList.add('loaded')" onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbGw9IiNlOWVjZWYiLz48Y2lyY2xlIGN4PSIxNTAiIGN5PSIxNTAiIHI9IjQwIiBmaWxsPSIjOEIwMDAwIiBvcGFjaXR5PSIwLjMiLz48dGV4dCB4PSIxNTAiIHk9IjE1NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzY2NiIgZm9udC1zaXplPSIxNiI+SW1hZ2UgTm90IEZvdW5kPC90ZXh0Pjwvc3ZnPg=='; this.style.opacity=1; this.classList.add('loaded');">`;
        // Add a loading placeholder
        imageContainer.style.background = '#f0f0f0';
        imageContainer.style.display = 'flex';
        imageContainer.style.alignItems = 'center';
        imageContainer.style.justifyContent = 'center';
    } else {
        imageContainer.innerHTML = `
            <svg width="100%" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
                <rect width="300" height="300" fill="#e9ecef"/>
                <circle cx="150" cy="150" r="40" fill="#8B0000" opacity="0.3"/>
                <text x="150" y="155" text-anchor="middle" fill="#666" font-size="16">No Image</text>
            </svg>`;
        imageContainer.style.background = 'transparent';
    }
    
    // Show the modal
    document.getElementById('fullPostModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFullPostModal() {
    document.getElementById('fullPostModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modals when clicking outside of them
window.onclick = function(event) {
    const postModal = document.getElementById('postModal');
    const fullPostModal = document.getElementById('fullPostModal');
    
    if (event.target === postModal) {
        closeModal();
    } else if (event.target === fullPostModal) {
        closeFullPostModal();
    }
}

// Close modals with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const postModal = document.getElementById('postModal');
        const fullPostModal = document.getElementById('fullPostModal');
        
        if (postModal.style.display === 'block') {
            closeModal();
        } else if (fullPostModal.style.display === 'block') {
            closeFullPostModal();
        }
    }
});
