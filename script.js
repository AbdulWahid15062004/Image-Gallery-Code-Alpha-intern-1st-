class ImageGallery {
    constructor() {

   this.images = [

/* NATURE */
{ src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800', title: 'Mountain Peak', category: 'nature' },
{ src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', title: 'Forest Path', category: 'nature' },
{ src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800', title: 'Desert Mountain Road', category: 'nature' },
{ src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', title: 'Ocean Waves', category: 'nature' },
{ src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', title: 'Ocean Waves', category: 'nature' },
{ src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800', title: 'Sunset Sky', category: 'nature' },

/* ANIMALS */
{ src: 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=800', title: 'Arctic Wolf', category: 'animals' },
{ src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800', title: 'Lion King', category: 'animals' },
{ src: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=800', title: 'Giraffe', category: 'animals' },
{ src: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800', title: 'Elephant', category: 'animals' },
{ src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800', title: 'Tiger with Wolf Eyes', category: 'animals' },
{ src: 'https://images.unsplash.com/photo-1453365607868-7deed8cc7d26?w=800', title: 'Dog like Bear Forest', category: 'animals' },

/* ARCHITECTURE */
{ src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800', title: 'Skyscraper', category: 'architecture' },
{ src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', title: 'Modern Building', category: 'architecture' },
{ src: 'https://images.unsplash.com/photo-1494522358652-f30e61a60313?w=800', title: 'Urban City Architecture', category: 'architecture' },
{ src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800', title: 'Modern Bridge Architecture', category: 'architecture' },
{ src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800', title: 'Beautiful Home View', category: 'architecture' },
{ src: 'https://images.unsplash.com/photo-1491884662610-dfcd28f30cfb?w=800', title: 'City Night', category: 'architecture' },

/* TECHNOLOGY */
{ src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800', title: 'Futuristic AI Network', category: 'technology' },
{ src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', title: 'Digital Data Technology', category: 'technology' },
{ src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'AI Future', category: 'technology' },
{ src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', title: 'Coding in Laptop', category: 'technology' },
{ src: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800', title: 'Laptop Work', category: 'technology' },
{ src: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800', title: 'Robot AI', category: 'technology' }

];

        this.currentImages = [];
        this.visibleCount = 9;
        this.currentImage = null;

        this.gallery = document.getElementById('gallery');
        this.lightbox = document.getElementById('lightbox');

        this.init();
    }

    init() {
        this.loadImages();
        this.bindEvents();
    }

    /* ---------------- FILTER ---------------- */
    getFilteredImages() {
        const active = document.querySelector('.filter-btn.active').dataset.filter;
        return this.images.filter(img => active === 'all' || img.category === active);
    }

    /* ---------------- LOAD ---------------- */
    loadImages() {
        const filtered = this.getFilteredImages();
        this.currentImages = filtered.slice(0, this.visibleCount);
        this.render();
    }

    /* ---------------- RENDER (NO INDEX BUG) ---------------- */
    render() {
        this.gallery.innerHTML = '';

        this.currentImages.forEach((img) => {

            const div = document.createElement('div');
            div.className = 'gallery-item';

            div.innerHTML = `
                <img src="${img.src}" alt="${img.title}">
                <div class="gallery-overlay">
                    <h3 class="gallery-title">${img.title}</h3>
                    <p class="gallery-category">${img.category}</p>
                </div>
            `;

            // 🔥 SAFE CLICK (OBJECT PASS)
            div.addEventListener('click', () => {
                this.open(img);
            });

            this.gallery.appendChild(div);
        });
    }

    /* ---------------- LIGHTBOX ---------------- */
    open(img) {
        this.currentImage = img;

        document.getElementById('lightboxImage').src = img.src;
        document.getElementById('imageTitle').textContent = img.title;
        document.getElementById('imageCategory').textContent = img.category;

        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    /* ---------------- NEXT / PREV (FIXED) ---------------- */
    next() {
        let list = this.currentImages;
        let i = list.indexOf(this.currentImage);
        i = (i + 1) % list.length;
        this.open(list[i]);
    }

    prev() {
        let list = this.currentImages;
        let i = list.indexOf(this.currentImage);
        i = (i - 1 + list.length) % list.length;
        this.open(list[i]);
    }

    /* ---------------- EVENTS ---------------- */
    bindEvents() {

        // filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {

                document.querySelectorAll('.filter-btn')
                    .forEach(b => b.classList.remove('active'));

                e.target.classList.add('active');

                this.visibleCount = 9;
                this.loadImages();
            });
        });

        // load more
        document.getElementById('loadMore').addEventListener('click', () => {
            this.visibleCount += 6;
            this.loadImages();
        });

        // lightbox controls
        document.getElementById('lightboxClose').onclick = () => this.close();
        document.getElementById('prevBtn').onclick = () => this.prev();
        document.getElementById('nextBtn').onclick = () => this.next();

        // outside click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.close();
        });

        // keyboard
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;

            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
    }
}

/* INIT */
document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
});