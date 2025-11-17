document.addEventListener('DOMContentLoaded', () => {
    // Funzione per popolare il footer
    const populateFooter = () => {
        const socialLinksContainer = document.querySelector('footer .social-links');
        const contactInfoContainer = document.querySelector('footer .contact-info');

        if (socialLinksContainer && contactInfoContainer) {
            const instagram = "https://www.instagram.com/gianmi.ferrari.arte?igsh=eDJ3dWxpN3ZxMWgw";
            const facebook = "https://www.facebook.com/share/1K38TuWBUf/?mibextid=wwXIfr";
            const phone = "+39 345 889 6961";
            const email = "info@gianmiarte.it";

            socialLinksContainer.innerHTML = ''; // Pulisce i link esistenti
            if (instagram) {
                socialLinksContainer.innerHTML += '<a href="' + instagram + '" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>';
            }
            if (facebook) {
                socialLinksContainer.innerHTML += '<a href="' + facebook + '" target="_blank" aria-label="Facebook"><i class="fab fa-facebook"></i></a>';
            }
            socialLinksContainer.innerHTML += '<a href="https://wa.me/' + phone.replace(/\s/g, '').replace('+', '') + '" target="_blank" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>';

            contactInfoContainer.innerHTML = '' +
                '<p><i class="fas fa-phone"></i> ' + phone + '</p>' +
                '<p><i class="fas fa-envelope"></i> <a href="mailto:' + email + '">' + email + '</a></p>';
        }
    };

    const initGalleryPage = async () => {
        const galleryGrid = document.getElementById('gallery-grid');
        if (!galleryGrid) return;

        const imageFiles = [
            "1.jpeg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg",
            "16.jpg", "17.jpg", "18.jpg", "19.jpg", "2.jpg", "20.jpg", "21.jpg",
            "22.jpg", "23.jpg", "24.jpg", "25.jpg", "26.jpg", "27.jpg", "28.jpg",
            "29.jpg", "3.jpg", "30.jpg", "31.jpg", "32.jpg", "33.jpg", "34.jpg",
            "35.jpg", "36.jpg", "37.jpg", "38.jpg", "39.jpg", "4.jpg", "40.jpg",
            "41.jpg", "42.jpg", "43.jpg", "44.jpg", "45.jpg", "46.jpg", "47.jpg",
            "48.jpg", "49.jpg", "5.jpg", "50.jpg", "51.jpeg", "52.jpeg", "53.jpg",
            "54.jpg", "55.jpg", "56.jpg", "57.jpg", "58.jpg", "59.jpg", "6.jpg",
            "60.jpg", "61.jpg", "62.jpg", "63.jpg", "64.jpg", "65.jpg", "66.jpg",
            "67.jpg", "68.jpeg", "69.jpg", "7.jpg", "70.jpg", "71.jpg", "72.jpg",
            "73.jpg", "74.jpg", "75.jpg", "76.jpg", "77.jpg", "78.jpg", "79.jpg",
            "8.jpg", "80.jpg", "81.jpeg", "82.jpeg", "83.jpeg", "84.jpeg", "85.jpeg",
            "86.jpeg", "87.jpeg", "88.jpeg", "89.jpeg", "9.jpg", "90.jpeg", "91.jpeg",
            "92.jpeg"
        ];

        const batchSize = 15;
        let currentIndex = 0;
        let metadataMap = new Map();

        const loadImages = (files) => {
            files.forEach(fileName => {
                const item = document.createElement('div');
                item.className = 'gallery-item';

                const img = document.createElement('img');
                img.src = `paintings/${fileName}`;
                img.alt = 'Opera d\'arte';
                img.loading = 'lazy';

                const overlay = document.createElement('div');
                overlay.className = 'overlay';

                const meta = metadataMap.get(fileName);
                let overlayContent = '';
                if (meta && meta.nome) {
                    overlayContent += '<span class="overlay-title">' + meta.nome + '</span>';
                }
                if (meta && meta.prezzo && !meta.venduto) {
                    overlayContent += '<span class="overlay-price">' + meta.prezzo + '</span>';
                } else if (meta && meta.venduto) {
                    overlayContent += '<span class="overlay-sold">Venduto</span>';
                }
                overlay.innerHTML = overlayContent || '<span class="overlay-title">Vedi dettagli</span>';

                item.appendChild(img);
                item.appendChild(overlay);
                galleryGrid.appendChild(item);

                item.addEventListener('click', () => openModal(fileName, meta));
            });
        };

        try {
            const metadataResponse = await fetch('paintings/metadata.json');
            const metadata = await metadataResponse.json().catch(() => []);
            metadataMap = new Map(metadata.map(item => [item.file, item]));

            const sentinel = document.createElement('div');
            sentinel.id = 'sentinel';
            galleryGrid.insertAdjacentElement('afterend', sentinel);

            let observer;
            const loadMoreImages = () => {
                const nextBatch = imageFiles.slice(currentIndex, currentIndex + batchSize);
                loadImages(nextBatch);
                currentIndex += batchSize;
                if (currentIndex >= imageFiles.length) {
                    if (observer && sentinel) observer.unobserve(sentinel);
                }
            };

            observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    loadMoreImages();
                }
            }, { rootMargin: '0px 0px 500px 0px' });

            observer.observe(sentinel);

            loadMoreImages();

        } catch (error) {
            console.error('Errore nel caricamento delle immagini della galleria:', error);
            galleryGrid.innerHTML = '<p>Impossibile caricare le opere. Riprova più tardi.</p>';
        }
    };

    // Funzioni per il modale
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');
    const closeModalBtn = document.querySelector('.close');

    const openModal = (fileName, meta) => {
        if (!modal) return;

        modal.style.display = 'flex';
        document.body.classList.add('no-scroll');
        if (modalImage) modalImage.src = `paintings/${fileName}`;

        const hasInfo = meta && Object.keys(meta).length > 1;

        if (hasInfo) {
            modal.classList.remove('no-info');
            if (modalCaption) {
                let captionHTML = '';
                if (meta.nome) captionHTML += '<h3>' + meta.nome + '</h3>';
                if (meta.storia) captionHTML += '<p>' + meta.storia + '</p>';
                if (meta.prezzo) captionHTML += '<p><strong>Prezzo:</strong> ' + meta.prezzo + '</p>';
                if (meta.venduto) captionHTML += '<p><em>Venduto</em></p>';
                if (meta.link_acquisto && !meta.venduto) {
                    captionHTML += '<a href="' + meta.link_acquisto + '" class="btn" target="_blank">Acquista</a>';
                }
                modalCaption.innerHTML = captionHTML;
            }
        } else {
            modal.classList.add('no-info');
            if (modalCaption) modalCaption.innerHTML = '';
        }
    };

    if (closeModalBtn) {
        closeModalBtn.onclick = () => {
            if (modal) {
                modal.style.display = 'none';
                document.body.classList.remove('no-scroll');
            }
        };
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            if (modal) {
                modal.style.display = 'none';
                document.body.classList.remove('no-scroll');
            }
        };
    }

    // Back to Top Button Logic
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.onscroll = () => {
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                backToTopButton.style.display = "block";
            } else {
                backToTopButton.style.display = "none";
            }
        };

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    }

    // Funzione per la pagina Biografia (ora hardcoded in HTML)
    const initBiographyPage = () => {
        // Content is now hardcoded in biografia.html
    };

    // Funzione per la pagina Stile (ora hardcoded in HTML)
    const initStylePage = () => {
        // Content is now hardcoded in stile.html
    };

    // Funzione per la pagina Contatti (ora hardcoded in HTML)
    const initContactsPage = () => {
        // Content is now hardcoded in contatti.html
    };

    // Dark Mode Switcher
    const themeSwitcher = document.getElementById('theme-switcher');
    const themeIcon = themeSwitcher ? themeSwitcher.querySelector('i') : null;

    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }
        localStorage.setItem('theme', theme);
    };

    if (themeSwitcher) {
        themeSwitcher.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);


    // Inizializzazione
    (async () => {
        populateFooter();

        if (document.getElementById('gallery-grid')) {
            initGalleryPage();
        }
        if (document.getElementById('biography-content')) {
            initBiographyPage();
        }
        if (document.getElementById('style-content')) {
            initStylePage();
        }
        if (document.querySelector('.contact-page-content')) {
            initContactsPage();
        }

        // Hamburger menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const mainNav = document.getElementById('main-nav');

        if (menuToggle && mainNav) {
            menuToggle.addEventListener('click', () => {
                mainNav.classList.toggle('active');
            });

            // Close menu when a link is clicked (for single-page navigation or smooth transitions)
            mainNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mainNav.classList.remove('active');
                });
            });
        }
    })();
});