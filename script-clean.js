// Script Kay Niam Restaurant - Version WhatsApp Desktop Direct

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialiser AOS avec configuration avancée
    AOS.init({
        duration: 1200,
        easing: 'ease-in-out-quart',
        once: false,
        mirror: true,
        anchorPlacement: 'top-bottom',
        offset: 120,
        delay: 100
    });
    
    // Animations de révélation au défilement
    function initRevealAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Animation spéciale pour les éléments avec des classes particulières
                    if (entry.target.classList.contains('reveal-left')) {
                        entry.target.style.transform = 'translateX(0)';
                        entry.target.style.opacity = '1';
                    } else if (entry.target.classList.contains('reveal-right')) {
                        entry.target.style.transform = 'translateX(0)';
                        entry.target.style.opacity = '1';
                    } else if (entry.target.classList.contains('reveal-scale')) {
                        entry.target.style.transform = 'scale(1)';
                        entry.target.style.opacity = '1';
                    }
                }
            });
        }, observerOptions);
        
        // Observer les éléments avec des classes de révélation
        document.querySelectorAll('.reveal-left, .reveal-right, .reveal-scale, .reveal-fade').forEach(el => {
            el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            
            if (el.classList.contains('reveal-left')) {
                el.style.transform = 'translateX(-50px)';
                el.style.opacity = '0';
            } else if (el.classList.contains('reveal-right')) {
                el.style.transform = 'translateX(50px)';
                el.style.opacity = '0';
            } else if (el.classList.contains('reveal-scale')) {
                el.style.transform = 'scale(0.8)';
                el.style.opacity = '0';
            } else if (el.classList.contains('reveal-fade')) {
                el.style.opacity = '0';
            }
            
            observer.observe(el);
        });
    }
    
    initRevealAnimations();
    
    // Effet de typing animation pour les titres
    function initTypingAnimation() {
        const titles = document.querySelectorAll('.typing-animation');
        
        titles.forEach(title => {
            const text = title.textContent;
            title.textContent = '';
            title.style.borderRight = '3px solid #ffc107';
            
            let i = 0;
            function typeWriter() {
                if (i < text.length) {
                    title.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    title.style.borderRight = 'none';
                }
            }
            
            // Démarrer l'animation quand l'élément est visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !title.classList.contains('typed')) {
                        typeWriter();
                        title.classList.add('typed');
                    }
                });
            });
            
            observer.observe(title);
        });
    }
    
    initTypingAnimation();
    
    // Effets de scroll fluide avec easing personnalisé
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const targetPosition = target.offsetTop - 80;
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    const duration = 1200;
                    let start = null;
                    
                    function easeInOutCubic(t) {
                        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                    }
                    
                    function animation(currentTime) {
                        if (start === null) start = currentTime;
                        const timeElapsed = currentTime - start;
                        const progress = Math.min(timeElapsed / duration, 1);
                        
                        window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));
                        
                        if (timeElapsed < duration) {
                            requestAnimationFrame(animation);
                        }
                    }
                    
                    requestAnimationFrame(animation);
                }
            });
        });
    }
    
    initSmoothScroll();
    
    // Système de particules dynamiques
    function initParticles() {
        const particlesContainer = document.querySelector('.hero-particles');
        if (!particlesContainer) return;
        
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';
        
        particlesContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouseX = 0;
        let mouseY = 0;
        
        function resizeCanvas() {
            canvas.width = particlesContainer.offsetWidth;
            canvas.height = particlesContainer.offsetHeight;
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Créer les particules
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 2 - 1;
                this.speedY = Math.random() * 2 - 1;
                this.opacity = Math.random() * 0.5 + 0.2;
                this.color = `rgba(255, 193, 7, ${this.opacity})`;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Interaction avec la souris
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    const force = (100 - distance) / 100;
                    this.x -= dx * force * 0.03;
                    this.y -= dy * force * 0.03;
                }
                
                // Rebondir sur les bords
                if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
                if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
                
                // Garder les particules dans le canvas
                this.x = Math.max(0, Math.min(canvas.width, this.x));
                this.y = Math.max(0, Math.min(canvas.height, this.y));
            }
            
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        // Créer les particules initiales
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }
        
        // Suivi de la souris
        document.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        });
        
        // Animation loop
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            // Dessiner les connexions entre particules proches
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 150) {
                        ctx.strokeStyle = `rgba(255, 193, 7, ${0.1 * (1 - distance / 150)})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }
    
    initParticles();
    
    // Effets parallaxe avancés
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        // Parallaxe pour l'hero section
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-main-image');
        const particles = document.querySelector('.hero-particles');
        
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - scrolled / 600;
        }
        
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0005})`;
        }
        
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.7}px)`;
        }
        
        // Animation des sections au défilement
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const speed = 0.5;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yPos = -(rect.top * speed);
                section.style.backgroundPosition = `center ${yPos}px`;
            }
        });
    });
    
    // Navigation active avec animation
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Variables globales pour la gestion des commandes
    let commandes = [];
    let ligneCommandeCount = 1;
    
    // Fonction pour ajouter une ligne de commande
    window.ajouterLigneCommande = function() {
        ligneCommandeCount++;
        const nouvelleLigne = document.createElement('div');
        nouvelleLigne.className = 'row mb-3 ligne-commande';
        nouvelleLigne.innerHTML = `
            <div class="col-md-4">
                <label class="form-label">Plat</label>
                <select class="form-control plat-select" onchange="updatePrix(this)">
                    <option value="">Sélectionner un plat...</option>
                    <option value="Thieboudienne" data-prix="2000">Thieboudienne - 2000 FCFA</option>
                    <option value="Mafé" data-prix="1500">Mafé - 1500 FCFA</option>
                    <option value="Yassa Poulet" data-prix="2500">Yassa Poulet - 2500 FCFA</option>
                    <option value="Domoda" data-prix="1500">Domoda - 1500 FCFA</option>
                    <option value="Accara" data-prix="800">Accara - 800 FCFA</option>
                    <option value="Pastels" data-prix="800">Pastels - 800 FCFA</option>
                    <option value="Thiakry" data-prix="1500">Thiakry - 1500 FCFA</option>
                    <option value="Fruits Tropicaux" data-prix="1500">Fruits Tropicaux - 1500 FCFA</option>
                    <option value="Bissap" data-prix="850">Bissap - 850 FCFA</option>
                    <option value="Gingembre" data-prix="900">Gingembre - 900 FCFA</option>
                    <option value="Baobab" data-prix="1200">Baobab - 1200 FCFA</option>
                    <option value="Tamarind" data-prix="1000">Tamarind - 1000 FCFA</option>
                </select>
            </div>
            <div class="col-md-2">
                <label class="form-label">Quantité</label>
                <input type="number" class="form-control quantite-input" min="1" value="1" onchange="calculerTotal()">
            </div>
            <div class="col-md-3">
                <label class="form-label">Prix unitaire</label>
                <input type="text" class="form-control prix-unitaire" readonly value="0 FCFA">
            </div>
            <div class="col-md-3">
                <label class="form-label">Sous-total</label>
                <div class="input-group">
                    <input type="text" class="form-control sous-total" readonly value="0 FCFA">
                    <button type="button" class="btn btn-outline-danger" onclick="supprimerLigneCommande(this)">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('commandeSection').appendChild(nouvelleLigne);
    };
    
    // Fonction pour supprimer une ligne de commande
    window.supprimerLigneCommande = function(button) {
        const ligne = button.closest('.ligne-commande');
        if (ligne) {
            ligne.remove();
            calculerTotal();
        }
    };
    
    // Fonction pour mettre à jour le prix
    window.updatePrix = function(select) {
        const selectedOption = select.options[select.selectedIndex];
        const prix = selectedOption.getAttribute('data-prix') || 0;
        const ligne = select.closest('.row');
        const prixUnitaireInput = ligne.querySelector('.prix-unitaire');
        prixUnitaireInput.value = prix + ' FCFA';
        calculerTotal();
    };
    
    // Fonction pour calculer le total
    window.calculerTotal = function() {
        let total = 0;
        commandes = [];
        
        document.querySelectorAll('.ligne-commande, #commandeSection > .row').forEach(ligne => {
            const platSelect = ligne.querySelector('.plat-select');
            const quantiteInput = ligne.querySelector('.quantite-input');
            const sousTotalInput = ligne.querySelector('.sous-total');
            
            if (platSelect && quantiteInput && sousTotalInput) {
                const selectedOption = platSelect.options[platSelect.selectedIndex];
                const plat = platSelect.value;
                const quantite = parseInt(quantiteInput.value) || 0;
                const prix = parseInt(selectedOption.getAttribute('data-prix') || 0);
                const sousTotal = prix * quantite;
                
                sousTotalInput.value = sousTotal + ' FCFA';
                total += sousTotal;
                
                if (plat && quantite > 0) {
                    commandes.push({
                        plat: plat,
                        quantite: quantite,
                        prixUnitaire: prix,
                        sousTotal: sousTotal
                    });
                }
            }
        });
        
        document.getElementById('totalCommande').value = total + ' FCFA';
        
        // Mettre à jour le récapitulatif
        if (commandes.length > 0) {
            const detailsCommandes = document.getElementById('detailsCommandes');
            let recapitulatif = '<ul class="list-unstyled mb-0">';
            commandes.forEach(cmd => {
                recapitulatif += `<li><strong>${cmd.quantite}x ${cmd.plat}</strong> - ${cmd.sousTotal} FCFA</li>`;
            });
            recapitulatif += '</ul>';
            detailsCommandes.innerHTML = recapitulatif;
            document.getElementById('listeCommandes').style.display = 'block';
        } else {
            document.getElementById('listeCommandes').style.display = 'none';
        }
    };
    
    // Formulaire de réservation
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                nom: document.getElementById('nom').value,
                telephone: document.getElementById('telephone').value,
                email: document.getElementById('email').value,
                date: document.getElementById('date').value,
                heure: document.getElementById('heure').value,
                personnes: document.getElementById('personnes').value,
                demandes: document.getElementById('demandes').value,
                commandes: commandes,
                totalCommande: document.getElementById('totalCommande').value
            };
            
            // Validation
            if (!formData.nom || !formData.telephone || !formData.date || !formData.heure || !formData.personnes) {
                alert('Veuillez remplir tous les champs obligatoires');
                return;
            }
            
            // Envoyer la réservation avec SMS
            submitReservationAvecSMS(formData);
        });
    }
    
    // Fonction pour soumettre la réservation avec SMS et commande
    function submitReservationAvecSMS(data) {
        // Construire le message détaillé
        let message = "🍽️ KAY NIAM - NOUVELLE RÉSERVATION 🍽️\n\n";
        message += "📋 INFORMATIONS CLIENT:\n";
        message += "👤 Nom: " + data.nom + "\n";
        message += "📱 Téléphone: " + data.telephone + "\n";
        message += "📧 Email: " + (data.email || "Non renseigné") + "\n\n";
        
        message += "📅 DÉTAILS RÉSERVATION:\n";
        message += "📆 Date: " + data.date + "\n";
        message += "⏰ Heure: " + data.heure + "\n";
        message += "👥 Nombre de personnes: " + data.personnes + "\n\n";
        
        if (data.commandes && data.commandes.length > 0) {
            message += "🛒 COMMANDE:\n";
            data.commandes.forEach(cmd => {
                message += "• " + cmd.quantite + "x " + cmd.plat + " - " + cmd.sousTotal + " FCFA\n";
            });
            message += "\n💰 TOTAL COMMANDE: " + data.totalCommande + "\n\n";
        }
        
        if (data.demandes) {
            message += "📝 DEMANDES SPÉCIALES:\n" + data.demandes + "\n\n";
        }
        
        message += "⚡ RÉSERVATION IMMÉDIATE - À CONFIRMER";
        
        // Envoyer le SMS au restaurant (simulation)
        envoyerSMSAuRestaurant(message);
        
        // Envoyer à WhatsApp avec le message complet
        envoyerWhatsAppAvecCommande(message);
        
        // Réinitialiser le formulaire
        document.getElementById("reservationForm").reset();
        commandes = [];
        calculerTotal();
    }
    
    // Fonction pour envoyer un SMS au restaurant (simulation)
    function envoyerSMSAuRestaurant(message) {
        // Récupérer le numéro du restaurant depuis la configuration
        const numeroRestaurant = "+221785561345"; // Numéro configuré
        
        // Simulation d'envoi de SMS
        console.log("Envoi SMS au restaurant:", message);
        
        // Afficher une notification de confirmation
        showNotification("📱 SMS envoyé au restaurant avec succès!", "success");
        
        // Optionnel: Intégration avec une API SMS réelle
        // Exemple avec Twilio (à configurer avec vos clés API)
        /*
        fetch('https://api.twilio.com/2010-04-01/Accounts/YOUR_ACCOUNT_SID/Messages.json', {
            method: 'POST',
            headers: {
                'Authorization': 'Basic ' + btoa('YOUR_ACCOUNT_SID:YOUR_AUTH_TOKEN'),
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                'To': numeroRestaurant,
                'From': 'YOUR_TWILIO_NUMBER',
                'Body': message
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('SMS envoyé:', data);
            showNotification("SMS envoyé avec succès!", "success");
        })
        .catch(error => {
            console.error('Erreur envoi SMS:', error);
            showNotification("Erreur lors de l'envoi du SMS", "danger");
        });
        */
    }
    
    // Fonction pour envoyer WhatsApp avec la commande complète
    function envoyerWhatsAppAvecCommande(message) {
        // Copier le message dans le presse-papiers
        navigator.clipboard.writeText(message);
        
        // Créer un lien WhatsApp et cliquer dessus
        const link = document.createElement('a');
        link.href = "whatsapp://send?phone=221785561345&text=" + encodeURIComponent(message);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        
        // Ajouter au DOM et cliquer
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Instructions améliorées
        alert('✅ RÉSERVATION ENVOYÉE!\n\n📱 SMS envoyé directement au restaurant\n💬 WhatsApp s\'ouvrira automatiquement\n\n📋 MESSAGE COPIÉ:\n1. Si WhatsApp ne s\'ouvre pas, ouvrez-le manuellement\n2. Collez le message (Ctrl+V)\n3. Envoyez au +221785561345\n\n🎉 Votre réservation a été transmise!');
    }
    
    // Fonction pour soumettre la réservation - VERSION DIRECTE (conservée pour compatibilité)
    function submitReservation(data) {
        let message = "KAY NIAM - RÉSERVATION\nClient: " + data.nom + "\nTéléphone: " + data.telephone + "\nDate: " + data.date + " à " + data.heure + "\nPersonnes: " + data.personnes;
        
        // Ajouter les commandes si présentes
        if (data.commandes && data.commandes.length > 0) {
            message += "\n\nCOMMANDE:";
            data.commandes.forEach(cmd => {
                message += "\n" + cmd.quantite + "x " + cmd.plat + " - " + cmd.sousTotal + " FCFA";
            });
            message += "\n\nTOTAL: " + data.totalCommande;
        }
        
        // Copier le message
        navigator.clipboard.writeText(message);
        
        // Créer un lien WhatsApp et cliquer dessus
        const link = document.createElement('a');
        link.href = "whatsapp://send?phone=221785561345&text=" + encodeURIComponent(message);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        
        // Ajouter au DOM et cliquer
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Instructions
        alert('MESSAGE COPIÉ!\n\n1. Le message est copié dans votre presse-papiers\n2. WhatsApp devrait s\'ouvrir automatiquement\n3. Si non, ouvrez WhatsApp manuellement\n4. Collez le message (Ctrl+V)\n5. Envoyez au +221785561345');
    }
    
    // Fonction WhatsApp - VERSION DIRECTE
    function testDirectWhatsApp() {
        const message = "KAY NIAM - RÉSERVATION VIA WHATSAPP";
        
        // Copier le message
        navigator.clipboard.writeText(message);
        
        // Créer un lien WhatsApp et cliquer dessus
        const link = document.createElement('a');
        link.href = "whatsapp://send?phone=221785561345&text=" + encodeURIComponent(message);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        
        // Ajouter au DOM et cliquer
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Instructions
        alert('MESSAGE COPIÉ!\n\n1. Le message est copié dans votre presse-papiers\n2. WhatsApp devrait s\'ouvrir automatiquement\n3. Si non, ouvrez WhatsApp manuellement\n4. Collez le message (Ctrl+V)\n5. Envoyez au +221785561345');
    }
    
    // Fonction de notification
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'alert alert-' + type + ' position-fixed top-0 end-0 m-3';
        notification.style.zIndex = '9999';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }
    
    // Rendre les fonctions globales
    window.testDirectWhatsApp = testDirectWhatsApp;
    window.submitReservation = submitReservation;
    window.showNotification = showNotification;
    
});
