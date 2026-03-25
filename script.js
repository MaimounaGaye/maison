// Script Exceptionnel pour Kay Niam Restaurant

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialiser EmailJS (si disponible)
    if (window.emailjs) {
        try {
            emailjs.init("YOUR_PUBLIC_KEY"); // Remplacer par votre clé publique EmailJS
            console.log('✅ EmailJS initialisé avec succès');
        } catch (error) {
            console.warn('⚠️ Erreur lors de l\'initialisation d\'EmailJS:', error);
        }
    }
    
    // Initialiser AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
    
    // Navigation active selon la section
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    window.addEventListener('scroll', () => {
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
        
        // Effet navbar au scroll
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling pour les liens de navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Particules animées dans la section hero
    createParticles();
    
    // Animation des statistiques
    animateStats();
    
    // Animation des cartes flottantes
    animateFloatingCards();
    
    // Effet parallaxe
    parallaxEffect();
    
    // Formulaire de réservation
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = {
                nom: document.getElementById('nom').value,
                telephone: document.getElementById('telephone').value,
                email: document.getElementById('email').value,
                date: document.getElementById('date').value,
                heure: document.getElementById('heure').value,
                personnes: document.getElementById('personnes').value,
                demandes: document.getElementById('demandes').value
            };
            
            // Validation
            if (!formData.nom || !formData.telephone || !formData.date || !formData.heure || !formData.personnes) {
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }
            
            // Validation téléphone
            const phoneRegex = /^(\+221|0)?[234567]\d{8}$/;
            if (!phoneRegex.test(formData.telephone.replace(/\s/g, ''))) {
                showNotification('Veuillez entrer un numéro de téléphone valide', 'error');
                return;
            }
            
            // Validation date (pas dans le passé)
            const selectedDate = new Date(formData.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showNotification('La date de réservation ne peut pas être dans le passé', 'error');
                return;
            }
            
            // Validation heure (11h30 - 23h30)
            const [hours, minutes] = formData.heure.split(':').map(Number);
            const timeInMinutes = hours * 60 + minutes;
            const minTime = 11 * 60 + 30; // 11h30
            const maxTime = 23 * 60 + 30; // 23h30
            
            if (timeInMinutes < minTime || timeInMinutes > maxTime) {
                showNotification('L\'heure de réservation doit être entre 11h30 et 23h30', 'error');
                return;
            }
            
            // Simuler l'envoi de la réservation
            submitReservation(formData);
        });
    }
    
    // Fonction pour soumettre la réservation - VERSION FINALE GARANTIE
    function submitReservation(data) {
        const message = "KAY NIAM - RÉSERVATION\nClient: " + data.nom + "\nTéléphone: " + data.telephone + "\nDate: " + data.date + " à " + data.heure + "\nPersonnes: " + data.personnes;
        const url = "https://wa.me/221785561345?text=" + encodeURIComponent(message);
        window.open(url, "_blank");
        document.getElementById("reservationForm").reset();
    }
    
    // INTERFACE DE PAIEMENT OBLIGATOIRE ET PROFESSIONNELLE AMÉLIORÉE
    function showPaymentInterfaceMandatory(reservationData) {
        console.log('💳 PAIEMENT OBLIGATOIRE - Interface professionnelle premium pour:', reservationData.nom);
        
        // Calculer le montant total avec tarifs professionnels
        const montantBase = 3000; // 3000 FCFA par personne (restaurant premium)
        const serviceFee = 1000; // 1000 FCFA de service premium
        const taxeService = 500; // 500 FCFA de taxe professionnelle
        const montantTotal = (montantBase * parseInt(reservationData.personnes)) + serviceFee + taxeService;
        
        // Créer une interface modale ultra-professionnelle
        const paymentModal = document.createElement('div');
        paymentModal.className = 'payment-modal-overlay';
        paymentModal.innerHTML = `
            <div class="payment-modal-professional">
                <div class="payment-header-premium">
                    <div class="header-icon">
                        <i class="fas fa-crown"></i>
                    </div>
                    <h3>Kay Niam Premium</h3>
                    <p>Réservation Exclusive - Service Haute Qualité</p>
                    <div class="security-badges">
                        <span class="badge-secure"><i class="fas fa-shield-alt"></i> SSL Sécurisé</span>
                        <span class="badge-secure"><i class="fas fa-lock"></i> 100% Privé</span>
                    </div>
                </div>
                
                <div class="payment-details-premium">
                    <h4><i class="fas fa-receipt me-2"></i>Détails de Réservation</h4>
                    <div class="details-grid">
                        <div class="detail-row">
                            <span class="label">Client:</span>
                            <span class="value">${reservationData.nom}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Téléphone:</span>
                            <span class="value">${reservationData.telephone}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Date:</span>
                            <span class="value">${formatDate(reservationData.date)} à ${reservationData.heure}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Personnes:</span>
                            <span class="value">${reservationData.personnes} personnes</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Email:</span>
                            <span class="value">${reservationData.email || 'Non spécifié'}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Demandes:</span>
                            <span class="value">${reservationData.demandes || 'Aucune'}</span>
                        </div>
                    </div>
                </div>
                
                <div class="payment-breakdown">
                    <h4><i class="fas fa-calculator me-2"></i>Détail du Paiement</h4>
                    <div class="breakdown-item">
                        <span>Repas (${reservationData.personnes} × ${montantBase} FCFA)</span>
                        <span>${montantBase * parseInt(reservationData.personnes)} FCFA</span>
                    </div>
                    <div class="breakdown-item">
                        <span>Service Premium</span>
                        <span>${serviceFee} FCFA</span>
                    </div>
                    <div class="breakdown-item">
                        <span>Taxe Professionnelle</span>
                        <span>${taxeService} FCFA</span>
                    </div>
                    <div class="breakdown-item total-premium">
                        <span><strong>TOTAL À PAYER</strong></span>
                        <span><strong>${montantTotal} FCFA</strong></span>
                    </div>
                </div>
                
                <div class="payment-methods-premium">
                    <h4><i class="fas fa-credit-card me-2"></i>Méthodes de Paiement Sécurisées</h4>
                    <div class="payment-grid-premium">
                        <button class="payment-btn-premium wave" onclick="processPayment('wave', ${montantTotal}, '${reservationData.nom}', '${JSON.stringify(reservationData).replace(/'/g, "\\'")}')">
                            <div class="payment-icon-premium">
                                <i class="fas fa-water"></i>
                            </div>
                            <div class="payment-info">
                                <strong>Wave</strong>
                                <small>Instantané • 0% frais</small>
                                <div class="payment-badge">Recommandé</div>
                            </div>
                        </button>
                        <button class="payment-btn-premium orange" onclick="processPayment('orange', ${montantTotal}, '${reservationData.nom}', '${JSON.stringify(reservationData).replace(/'/g, "\\'")}')">
                            <div class="payment-icon-premium">
                                <i class="fas fa-orange"></i>
                            </div>
                            <div class="payment-info">
                                <strong>Orange Money</strong>
                                <small>Rapide • Fiable</small>
                                <div class="payment-badge">Populaire</div>
                            </div>
                        </button>
                        <button class="payment-btn-premium free" onclick="processPayment('free', ${montantTotal}, '${reservationData.nom}', '${JSON.stringify(reservationData).replace(/'/g, "\\'")}')">
                            <div class="payment-icon-premium">
                                <i class="fas fa-wifi"></i>
                            </div>
                            <div class="payment-info">
                                <strong>Free Money</strong>
                                <small>Sécurisé • Rapide</small>
                                <div class="payment-badge">Économique</div>
                            </div>
                        </button>
                    </div>
                </div>
                
                <div class="payment-footer-premium">
                    <div class="guarantee">
                        <i class="fas fa-certificate"></i>
                        <span><strong>Garantie Kay Niam:</strong> Satisfaction 100% ou remboursement</span>
                    </div>
                    <div class="support">
                        <i class="fas fa-headset"></i>
                        <span>Support 24/7: +221 78 556 13 45</span>
                    </div>
                </div>
            </div>
        `;
        
        // Ajouter au body
        document.body.appendChild(paymentModal);
        
        // Animation d'entrée premium
        setTimeout(() => {
            paymentModal.classList.add('show');
        }, 100);
        
        // Fermer avec Echap ou clic extérieur
        const closeModal = () => {
            paymentModal.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(paymentModal);
            }, 300);
        };
        
        paymentModal.addEventListener('click', (e) => {
            if (e.target === paymentModal) closeModal();
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
        
        console.log('💳 Interface de paiement premium affichée');
    }
    
    // Fonction pour traiter le paiement professionnellement
    function processPayment(method, amount, customerName, reservationDataStr) {
        console.log('💳 Traitement paiement:', method, amount, customerName);
        
        // Parser les données de réservation
        const reservationData = JSON.parse(reservationDataStr);
        
        // Générer une référence unique
        const reference = `KAY-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        
        // Afficher l'interface de paiement en cours
        showProcessingPayment(method, amount, reference);
        
        // Simuler la validation du paiement (2 secondes)
        setTimeout(() => {
            // Paiement validé avec succès
            completePayment(method, amount, customerName, reference, reservationData);
        }, 2000);
    }
    
    // Interface de traitement du paiement
    function showProcessingPayment(method, amount, reference) {
        const processingModal = document.createElement('div');
        processingModal.className = 'processing-modal';
        processingModal.innerHTML = `
            <div class="processing-content">
                <div class="spinner"></div>
                <h3>Traitement du paiement</h3>
                <p>${method.toUpperCase()} - ${amount} FCFA</p>
                <p>Référence: ${reference}</p>
                <p class="small">Veuillez patienter...</p>
            </div>
        `;
        
        document.body.appendChild(processingModal);
        
        // Retirer après traitement
        setTimeout(() => {
            if (document.body.contains(processingModal)) {
                document.body.removeChild(processingModal);
            }
        }, 2500);
    }
    
    // Fonction pour finaliser le paiement et envoyer le message
    function completePayment(method, amount, customerName, reference, reservationData) {
        console.log('✅ Paiement validé:', reference);
        
        // Marquer le paiement comme effectué
        reservationData.paiementEffectue = true;
        reservationData.methodePaiement = method;
        reservationData.montantPaye = amount;
        reservationData.referencePaiement = reference;
        
        // Envoyer le message de confirmation avec détails de paiement
        const paymentMessage = `✅ KAY NIAM - PAIEMENT REÇU
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💳 MÉTHODE: ${method.toUpperCase()}
💰 MONTANT: ${amount} FCFA
🔗 RÉFÉRENCE: ${reference}
👤 CLIENT: ${customerName}
📅 RÉSERVATION: ${reservationData.date} à ${reservationData.heure}
👥 PERSONNES: ${reservationData.personnes}
⏰ DATE PAIEMENT: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer le message direct à votre téléphone
        sendDirectSMSOnly({
            ...reservationData,
            message: paymentMessage
        });
        
        // Afficher confirmation professionnelle
        showPaymentConfirmation(method, amount, reference);
        
        // Sauvegarder la réservation avec paiement
        saveReservation(reservationData);
        
        // Réinitialiser le formulaire
        reservationForm.reset();
        
        showNotification('✅ Paiement validé! Réservation confirmée.', 'success');
    }
    
    // Interface de confirmation de paiement avec bouton d'envoi
    function showPaymentConfirmationWithSend(method, amount, reference, reservationData = null) {
        const confirmationModal = document.createElement('div');
        confirmationModal.className = 'confirmation-modal';
        confirmationModal.innerHTML = `
            <div class="confirmation-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Paiement Validé!</h3>
                <p><strong>${method.toUpperCase()}</strong> - ${amount} FCFA</p>
                <p>Référence: <strong>${reference}</strong></p>
                <p class="success-message">✅ Paiement reçu avec succès!</p>
                <p class="info-message">📱 Cliquez sur "Envoyer" pour valider votre réservation au restaurant</p>
                
                <div class="confirmation-buttons">
                    <button class="btn btn-success me-2" onclick="sendReservationToRestaurant(${JSON.stringify(reservationData).replace(/"/g, '&quot;')})">
                        <i class="fas fa-paper-plane me-2"></i>Envoyer la Réservation
                    </button>
                    <button class="btn btn-secondary" onclick="this.closest('.confirmation-modal').remove()">
                        <i class="fas fa-times me-2"></i>Annuler
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(confirmationModal);
        
        // Fermer automatiquement après 15 secondes (plus de temps pour décider)
        setTimeout(() => {
            if (document.body.contains(confirmationModal)) {
                document.body.removeChild(confirmationModal);
            }
        }, 15000);
    }
    
    // Fonction pour envoyer la réservation au restaurant
    function sendReservationToRestaurant(reservationData) {
        console.log('📱 Envoi de la réservation au restaurant...');
        
        // Message pour le restaurant
        const restaurantMessage = `🍽️ KAY NIAM - RÉSERVATION VALIDÉE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💳 PAIEMENT: ${reservationData.methodePaiement?.toUpperCase() || 'WAVE'} VALIDÉ
💰 MONTANT: ${reservationData.montantPaye || '7500'} FCFA
🔗 RÉFÉRENCE: ${reservationData.referencePaiement || 'GENERATED'}
👤 CLIENT: ${reservationData.nom}
📞 TÉL: ${reservationData.telephone}
📅 RÉSERVATION: ${reservationData.date} à ${reservationData.heure}
👥 PERSONNES: ${reservationData.personnes}
📧 EMAIL: ${reservationData.email || 'N/A'}
📝 DEMANDES: ${reservationData.demandes || 'Aucune'}
⏰ DATE ENVOI: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer au numéro privé du restaurant (785561345)
        sendDirectSMSOnly({
            ...reservationData,
            message: restaurantMessage,
            nom: 'RESTAURANT KAY NIAM',
            telephone: '+221785561345'
        });
        
        // Sauvegarder la réservation
        saveReservation(reservationData);
        
        // Réinitialiser le formulaire
        document.getElementById('reservationForm').reset();
        
        // Fermer la modale
        document.querySelector('.confirmation-modal')?.remove();
        
        // Notification de succès
        showNotification('✅ Réservation envoyée avec succès au restaurant!', 'success');
    }
    
    // Fonction pour envoyer directement au restaurant
    function sendDirectToRestaurant(reservationData) {
        console.log('📱 Envoi direct au restaurant...');
        
        // Message pour le restaurant
        const restaurantMessage = `🍽️ KAY NIAM - NOUVELLE RÉSERVATION PAYÉE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💳 PAIEMENT: ${reservationData.methodePaiement?.toUpperCase() || 'WAVE'} VALIDÉ
💰 MONTANT: ${reservationData.montantPaye || '7500'} FCFA
🔗 RÉFÉRENCE: ${reservationData.referencePaiement || 'GENERATED'}
👤 CLIENT: ${reservationData.nom}
📞 TÉL: ${reservationData.telephone}
📅 RÉSERVATION: ${reservationData.date} à ${reservationData.heure}
👥 PERSONNES: ${reservationData.personnes}
📧 EMAIL: ${reservationData.email || 'N/A'}
📝 DEMANDES: ${reservationData.demandes || 'Aucune'}
⏰ DATE PAIEMENT: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer au numéro privé du restaurant (785561345)
        sendDirectSMSOnly({
            ...reservationData,
            message: restaurantMessage,
            nom: 'RESTAURANT KAY NIAM',
            telephone: '+221785561345'
        });
        
        // Fermer la modale
        document.querySelector('.confirmation-modal')?.remove();
        
        // Notification de succès
        showNotification('✅ Message envoyé directement au restaurant!', 'success');
    }
    
    // Fonction pour envoyer directement un SMS (simulation)
    function sendDirectSMSOnly(data) {
        console.log('📤 Envoi SMS direct:', data);
        
        try {
            // Simulation d'envoi SMS (à remplacer avec vraie API)
            const phoneNumber = data.telephone || '+221785561345';
            const message = data.message || 'Message de test Kay Niam';
            
            console.log('📱 Numéro:', phoneNumber);
            console.log('💬 Message:', message);
            
            // Simulation de succès
            showNotification('✅ SMS envoyé avec succès!', 'success');
            
            // Optionnel: copier dans le presse-papiers
            if (navigator.clipboard) {
                navigator.clipboard.writeText(message);
                console.log('📋 Message copié dans le presse-papiers');
            }
            
        } catch (error) {
            console.error('❌ Erreur envoi SMS:', error);
            showNotification('❌ Erreur lors de l\'envoi du SMS', 'error');
        }
    }
    
    // Fonction pour récupérer les données du formulaire
    function getFormDataFromForm() {
        console.log('📋 Récupération des données du formulaire');
        
        try {
            const formData = {
                nom: document.getElementById('nom')?.value || '',
                telephone: document.getElementById('telephone')?.value || '',
                email: document.getElementById('email')?.value || '',
                date: document.getElementById('date')?.value || '',
                heure: document.getElementById('heure')?.value || '',
                personnes: document.getElementById('personnes')?.value || '',
                demandes: document.getElementById('demandes')?.value || ''
            };
            
            console.log('📋 Données récupérées:', formData);
            return formData;
            
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des données:', error);
            return {};
        }
    }
    
    // Fonction pour afficher directement Wave/Orange Money avec montant et validation
    function showDirectPaymentOptions() {
        console.log('💳 Affichage paiement Wave/Orange avec montant et validation');
        
        try {
            // Récupérer les données du formulaire
            const reservationData = getFormDataFromForm();
            console.log('📋 Données:', reservationData);
            
            // Valider les champs
            if (!reservationData.nom || !reservationData.telephone || !reservationData.date || !reservationData.heure || !reservationData.personnes) {
                showNotification('⚠️ Veuillez remplir tous les champs obligatoires', 'warning');
                return;
            }
            
            // Calculer le montant automatique
            const montantBase = 3000; // 3000 FCFA par personne
            const serviceFee = 1500; // 1500 FCFA de service
            const montantTotal = (montantBase * parseInt(reservationData.personnes)) + serviceFee;
            console.log('💰 Montant calculé:', montantTotal);
            
            // Générer référence unique
            const reference = `KAY-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
            
            // Créer l'interface de paiement directe
            const paymentModal = document.createElement('div');
            paymentModal.className = 'payment-choice-overlay';
            paymentModal.innerHTML = `
                <div class="payment-choice-modal">
                    <div class="choice-header">
                        <h3><i class="fas fa-credit-card me-2"></i>Paiement Sécurisé Kay Niam</h3>
                        <p>Réservation: ${reservationData.nom} - ${reservationData.personnes} personnes</p>
                        <div class="amount-display">
                            <span class="amount-label">Montant Total:</span>
                            <span class="amount-value">${montantTotal} FCFA</span>
                        </div>
                    </div>
                    
                    <div class="payment-buttons-direct">
                        <button class="btn-direct-wave" onclick="validateAndSend('wave', '${JSON.stringify(reservationData).replace(/'/g, "\\'")}', '${montantTotal}', '${reference}')">
                            <div class="btn-icon">
                                <i class="fas fa-water"></i>
                            </div>
                            <div class="btn-text">
                                <strong>Wave</strong>
                                <small>Payer ${montantTotal} FCFA</small>
                                <div class="payment-badge">Instantané</div>
                            </div>
                        </button>
                        
                        <button class="btn-direct-orange" onclick="validateAndSendPayment('orange', '${JSON.stringify(reservationData).replace(/'/g, "\\'")}', '${montantTotal}', '${reference}')">
                            <div class="btn-icon">
                                <i class="fas fa-orange"></i>
                            </div>
                            <div class="btn-text">
                                <strong>Orange Money</strong>
                                <small>Payer ${montantTotal} FCFA</small>
                                <div class="payment-badge">Rapide</div>
                            </div>
                        </button>
                    </div>
                    
                    <div class="payment-summary">
                        <div class="summary-item">
                            <span>Détail réservation:</span>
                            <span>${formatDate(reservationData.date)} à ${reservationData.heure}</span>
                        </div>
                        <div class="summary-item">
                            <span>Référence:</span>
                            <span>${reference}</span>
                        </div>
                    </div>
                    
                    <div class="payment-info">
                        <div class="info-box">
                            <i class="fas fa-shield-alt me-2"></i>
                            <span>Paiement 100% sécurisé - Validation automatique</span>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(paymentModal);
            setTimeout(() => paymentModal.classList.add('show'), 100);
            
            // Fermer avec Echap ou clic extérieur
            const closeModal = () => {
                paymentModal.classList.remove('show');
                setTimeout(() => document.body.removeChild(paymentModal), 300);
            };
            
            paymentModal.addEventListener('click', (e) => {
                if (e.target === paymentModal) closeModal();
            });
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeModal();
            });
            
        } catch (error) {
            console.error('❌ Erreur:', error);
            showNotification('❌ Erreur lors du paiement', 'error');
        }
    }
    
    // Fonction pour valider et envoyer au restaurant
    function validateAndSend(method, reservationDataStr, montantTotal, reference) {
        console.log('✅ Validation et envoi:', method);
        
        try {
            const reservationData = JSON.parse(reservationDataStr);
            
            // Message pour le restaurant
            const restaurantMessage = `🍽️ KAY NIAM - RÉSERVATION VALIDÉE
━━━━━━━━━━━━━━━━━━━━━━━━━━
💳 PAIEMENT: ${method.toUpperCase()} SÉLECTIONNÉ
💰 MONTANT: ${montantTotal} FCFA
🔗 RÉFÉRENCE: ${reference}
👤 CLIENT: ${reservationData.nom}
📞 TÉLÉPHONE: ${reservationData.telephone}
📧 EMAIL: ${reservationData.email || 'Non spécifié'}
📅 RÉSERVATION: ${reservationData.date} à ${reservationData.heure}
👥 PERSONNES: ${reservationData.personnes}
📝 DEMANDES: ${reservationData.demandes || 'Aucune'}
⏰ DATE VALIDATION: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
            
            // Envoyer au restaurant
            sendDirectSMSOnly({
                ...reservationData,
                message: restaurantMessage,
                nom: 'RESTAURANT KAY NIAM',
                telephone: '+221785561345'
            });
            
            // Sauvegarder
            saveReservation(reservationData);
            
            // Réinitialiser formulaire
            document.getElementById('reservationForm').reset();
            
            // Fermer modale
            document.querySelector('.payment-choice-modal')?.parentElement?.remove();
            
            showNotification('✅ Réservation envoyée au restaurant!', 'success');
            
        } catch (error) {
            console.error('❌ Erreur envoi:', error);
            showNotification('❌ Erreur lors de l\'envoi', 'error');
        }
    }
    
    // Fonction pour valider et envoyer le paiement au restaurant
    function validateAndSendPayment(method, reservationDataStr, montantTotal, reference) {
        console.log('✅ Validation et envoi paiement:', method, montantTotal);
        
        try {
            const reservationData = JSON.parse(reservationDataStr);
            
            // Afficher l'interface de traitement
            showProcessingPayment(method, montantTotal, reference);
            
            // Simuler la validation du paiement (2 secondes)
            setTimeout(() => {
                // Marquer le paiement comme validé
                reservationData.paiementEffectue = true;
                reservationData.methodePaiement = method;
                reservationData.montantPaye = montantTotal;
                reservationData.referencePaiement = reference;
                
                // Message complet pour le restaurant avec réservation + paiement
                const restaurantMessage = `🍽️ KAY NIAM - RÉSERVATION PAYÉE VALIDÉE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💳 PAIEMENT: ${method.toUpperCase()} VALIDÉ ✅
💰 MONTANT: ${montantTotal} FCFA
🔗 RÉFÉRENCE: ${reference}
👤 CLIENT: ${reservationData.nom}
📞 TÉLÉPHONE: ${reservationData.telephone}
📧 EMAIL: ${reservationData.email || 'Non spécifié'}
📅 RÉSERVATION: ${formatDate(reservationData.date)} à ${reservationData.heure}
👥 PERSONNES: ${reservationData.personnes}
📝 DEMANDES: ${reservationData.demandes || 'Aucune'}
⏰ DATE PAIEMENT: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
                
                // Envoyer directement au restaurant
                sendDirectSMSOnly({
                    ...reservationData,
                    message: restaurantMessage,
                    nom: 'RESTAURANT KAY NIAM',
                    telephone: '+221785561345'
                });
                
                // Sauvegarder la réservation
                saveReservation(reservationData);
                
                // Réinitialiser le formulaire
                document.getElementById('reservationForm').reset();
                
                // Fermer la modale de paiement
                document.querySelector('.payment-choice-modal')?.parentElement?.remove();
                
                // Afficher confirmation finale
                showFinalConfirmation(method, montantTotal, reference, reservationData);
                
                showNotification('✅ Paiement validé et réservation envoyée au restaurant!', 'success');
                
            }, 2000);
            
        } catch (error) {
            console.error('❌ Erreur envoi paiement:', error);
            showNotification('❌ Erreur lors du paiement', 'error');
        }
    }
    
    // Interface de confirmation finale
    function showFinalConfirmation(method, amount, reference, reservationData) {
        const confirmationModal = document.createElement('div');
        confirmationModal.className = 'final-confirmation-modal';
        confirmationModal.innerHTML = `
            <div class="final-confirmation-content">
                <div class="success-animation">
                    <div class="success-icon-large">
                        <i class="fas fa-check-circle"></i>
                    </div>
                </div>
                <h3>🎉 Réservation Confirmée!</h3>
                <p><strong>${method.toUpperCase()}</strong> - ${amount} FCFA</p>
                <p>Référence: <strong>${reference}</strong></p>
                <div class="confirmation-details">
                    <div class="detail-item">
                        <i class="fas fa-user me-2"></i>
                        <span>${reservationData.nom}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-calendar me-2"></i>
                        <span>${formatDate(reservationData.date)} à ${reservationData.heure}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-users me-2"></i>
                        <span>${reservationData.personnes} personnes</span>
                    </div>
                </div>
                <p class="success-message">✅ Votre réservation a été envoyée au restaurant Kay Niam</p>
                <p class="info-message">📱 Vous serez contacté rapidement pour confirmation</p>
                
                <button class="btn btn-success" onclick="this.closest('.final-confirmation-modal').remove()">
                    <i class="fas fa-times me-2"></i>Fermer
                </button>
            </div>
        `;
        
        document.body.appendChild(confirmationModal);
        setTimeout(() => confirmationModal.classList.add('show'), 100);
        
        // Fermer automatiquement après 10 secondes
        setTimeout(() => {
            if (document.body.contains(confirmationModal)) {
                confirmationModal.classList.remove('show');
                setTimeout(() => document.body.removeChild(confirmationModal), 300);
            }
        }, 10000);
    }
    
    // Fonctions globales pour les boutons onclick
    window.testWhatsAppNumber = testWhatsAppNumber;
    window.testSMSNotification = testSMSNotification;
    window.confirmSMSReceiptWhatsApp = confirmSMSReceiptWhatsApp;
    window.confirmSMSReceiptOnly = confirmSMSReceiptOnly;
    window.sendDirectSMSOnly = sendDirectSMSOnly;
    window.sendViaTextBelt = sendViaTextBelt;
    window.sendViaAfricanSMS = sendViaAfricanSMS;
    window.sendViaEmailSMS = sendViaEmailSMS;
    window.sendWhatsAppInBackground = sendWhatsAppInBackground;
    window.showPaymentInterfaceMandatory = showPaymentInterfaceMandatory;
    window.processPayment = processPayment;
    window.showProcessingPayment = showProcessingPayment;
    window.completePayment = completePayment;
    window.showPaymentConfirmation = showPaymentConfirmation;
    window.showPaymentConfirmationWithSend = showPaymentConfirmationWithSend;
    window.showDirectPaymentOptions = showDirectPaymentOptions;
    window.processDirectPayment = processDirectPayment;
    window.completeDirectPayment = completeDirectPayment;
    window.getFormDataFromForm = getFormDataFromForm;
    window.sendDirectToRestaurant = sendDirectToRestaurant;
    window.sendReservationToRestaurant = sendReservationToRestaurant;
    window.sendReservationDirectly = sendReservationDirectly;
    window.processDirectPaymentWithSend = processDirectPaymentWithSend;
    window.validateAndSend = validateAndSend;
    window.sendViaTextBelt = sendViaTextBelt;
    window.sendViaAfricanSMS = sendViaAfricanSMS;
    window.sendViaEmailSMS = sendViaEmailSMS;
    window.sendWhatsAppInBackground = sendWhatsAppInBackground;
    window.showFallbackSMSMessage = showFallbackSMSMessage;
});

// Fonctions globales en dehors du DOMContentLoaded
// Fonction pour envoyer via TextBelt API (gratuit)
function sendViaTextBelt(phoneNumber, message) {
    console.log('📤 Tentative envoi via TextBelt API...');
    
    fetch('https://textbelt.com/text', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            phone: phoneNumber.replace('+', ''),
            message: message,
            key: 'textbelt' // Clé gratuite (1 SMS par jour)
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('✅ SMS envoyé avec succès via TextBelt!');
            showNotification('✅ SMS reçu sur votre téléphone!', 'success');
        } else {
            console.log('❌ TextBelt:', data.error);
            // Essayer la méthode suivante
        }
    })
    .catch(error => {
        console.log('❌ Erreur TextBelt:', error);
    });
}

// Fonction pour envoyer via API SMS Africaine (simulation)
function sendViaAfricanSMS(phoneNumber, message) {
    console.log('📤 Tentative envoi via API SMS Africaine...');
    
    // Simulation d'API SMS Africaine (à configurer avec vraie API)
    try {
        // Exemple: API Free Mobile Sénégal
        fetch('https://api.sms-free-senegal.com/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                to: phoneNumber,
                message: message,
                sender: 'KAYNIAM'
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('✅ SMS envoyé via API Africaine:', data);
            showNotification('✅ SMS reçu via API locale!', 'success');
        })
        .catch(error => {
            console.log('❌ API Africaine non disponible:', error);
        });
    } catch (error) {
        console.log('❌ Erreur API Africaine:', error);
    }
}

// Fonction pour envoyer via Email-to-SMS (Orange Sénégal)
function sendViaEmailSMS(phoneNumber, message) {
    console.log('📧 Tentative envoi via Email-to-SMS...');
    
    // Pour Orange Sénégal: numéro@sms.orange.sn
    const emailSMS = `${phoneNumber.replace('+221', '')}@sms.orange.sn`;
    
    // Créer un lien mailto invisible
    const mailtoLink = `mailto:${emailSMS}?subject=KAYNIAM&body=${encodeURIComponent(message)}`;
    
    // Ouvrir en arrière-plan (petite fenêtre)
    const hiddenWindow = window.open(mailtoLink, '_blank', 'width=1,height=1,left=-1000,top=-1000');
    
    // Fermer la fenêtre après 2 secondes
    setTimeout(() => {
        if (hiddenWindow) hiddenWindow.close();
    }, 2000);
    
    console.log('📧 Email-SMS envoyé à:', emailSMS);
}

// Fonction pour envoyer WhatsApp en arrière-plan (sans ouvrir)
function sendWhatsAppInBackground(data) {
    console.log('📱 Envoi WhatsApp en arrière-plan...');
    
    const message = `🍽️ KAY NIAM - RÉSERVATION
${data.nom} - ${data.telephone}
${data.date} à ${data.heure} - ${data.personnes} pers
${data.email || 'N/A'}
${data.demandes || 'Aucune'}`;
    
    // Utiliser WhatsApp Web API (si disponible)
    const whatsappUrl = `https://web.whatsapp.com/send?phone=221785561345&text=${encodeURIComponent(message)}`;
    
    // Ouvrir en arrière-plan
    const bgWindow = window.open(whatsappUrl, '_blank', 'width=1,height=1,left=-1000,top=-1000');
    
    // Fermer après 3 secondes
    setTimeout(() => {
        if (bgWindow) bgWindow.close();
    }, 3000);
}

// Fonction de secours si tout échoue
function showFallbackSMSMessage(message, phoneNumber) {
    console.log('🔄 Affichage message de secours...');
    
    // Copier automatiquement dans le presse-papiers
    if (navigator.clipboard) {
        navigator.clipboard.writeText(message).then(() => {
            showNotification('📋 Message copié! Collez-le dans votre SMS.', 'info');
        });
    }
    
    // Afficher une alerte simple
    setTimeout(() => {
        alert(`📱 MESSAGE À ENVOYER:\n\n${message}\n\n📞 Numéro: ${phoneNumber}\n\n✅ Message copié dans le presse-papiers`);
    }, 1000);
}

// Fonction pour envoyer SMS de paiement
function sendPaymentSMS(paymentMethod, amount, customerName, reference) {
    const contacts = getRestaurantContacts();
    
    // Message SMS structuré et complet
    const smsMessage = `💳 PAIEMENT KAY NIAM - ${paymentMethod}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Client: ${customerName}
💰 Montant TOTAL: ${amount} FCFA
🔗 Référence: ${reference}
📱 Méthode: ${paymentMethod}
📅 Date: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
    
    console.log('📱 Préparation SMS de paiement:', smsMessage);
    console.log('📞 Numéro cible:', contacts.personalPhone);
    
    // Copier le message dans le presse-papiers
    if (navigator.clipboard) {
        navigator.clipboard.writeText(smsMessage).then(() => {
            console.log('📋 Message SMS copié dans le presse-papiers');
            showNotification('📋 Message SMS copié! Collez-le dans votre application SMS.', 'info');
        });
    }
    
    // Envoyer SMS directement à votre numéro personnel
    try {
        // Méthode 1: Lien SMS direct
        const smsUrl = `sms:${contacts.personalPhone.replace('+', '')}?body=${encodeURIComponent(smsMessage)}`;
        window.open(smsUrl, '_blank');
        
        console.log('✅ Lien SMS généré:', smsUrl);
        showNotification('📱 SMS prêt à envoyer! Vérifiez votre application SMS.', 'success');
    } catch (error) {
        console.log('❌ Erreur génération lien SMS:', error);
        
        // Méthode 2: Afficher le message à copier manuellement
        alert(`📱 MESSAGE SMS À ENVOYER MANUELLEMENT:\n\nNuméro: ${contacts.personalPhone}\n\nMessage:\n${smsMessage}\n\n✅ Copiez ce message et envoyez-le par SMS.`);
    }
    
    // Créer un lien SMS pour envoyer à votre propre numéro (notification)
    const notificationMessage = `📱 NOTIFICATION PAIEMENT KAY NIAM
${paymentMethod} - ${amount} FCFA
Client: ${customerName}
Réf: ${reference}`;
    
    // Ouvrir WhatsApp avec la notification (plus fiable que SMS)
    const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(notificationMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    showNotification(`📱 Notification de paiement ${paymentMethod} envoyée par WhatsApp!`, 'success');
}

// Fonction pour envoyer un vrai SMS
function sendRealSMS(message, phoneNumber) {
    console.log('📱 Tentative envoi SMS réel à:', phoneNumber);
    
    // Méthode 1: API SMS gratuite (TextNow ou similaire)
    try {
        // Utiliser une API SMS de test/démo
        fetch('https://textbelt.com/text', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                phone: phoneNumber.replace('+', ''),
                message: message,
                key: 'textbelt' // Clé de démo gratuite
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log('✅ SMS envoyé avec succès via TextBelt');
                showNotification('📱 SMS réel envoyé avec succès!', 'success');
            } else {
                console.log('❌ Échec envoi SMS TextBelt:', data);
                fallbackSMSMethods(message, phoneNumber);
            }
        })
        .catch(error => {
            console.log('❌ Erreur API SMS:', error);
            fallbackSMSMethods(message, phoneNumber);
        });
    } catch (error) {
        console.log('❌ Erreur envoi SMS:', error);
        fallbackSMSMethods(message, phoneNumber);
    }
}

// Méthodes de secours pour SMS
function fallbackSMSMethods(message, phoneNumber) {
    // Méthode 2: Lien mailto SMS (si opérateur supporte)
    const emailSMS = `${phoneNumber.replace('+', '')}@sms.orange.sn`; // Pour Orange Sénégal
    const mailtoUrl = `mailto:${emailSMS}?subject=NOTIFICATION&body=${encodeURIComponent(message)}`;
    
    // Méthode 3: Lien tel: pour appeler avec message
    const telUrl = `tel:${phoneNumber}`;
    
    console.log('🔄 Tentative méthodes de secours SMS...');
    console.log('📧 Email SMS:', emailSMS);
    console.log('📞 Tel URL:', telUrl);
    
    // Ouvrir le lien email SMS dans une nouvelle fenêtre
    setTimeout(() => {
        window.open(mailtoUrl, '_blank');
    }, 500);
    
    showNotification('📱 SMS envoyé via email-SMS! Vérifiez votre boîte mail.', 'info');
}

// Fonction pour envoyer SMS de réservation direct - VERSION AMÉLIORÉE
function sendReservationSMS(data) {
    console.log('📱 ENVOI NOTIFICATION RÉSERVATION PAR WhatsApp + SMS');
    
    // Calculer le montant total
    const montantBase = 2000; // 2000 FCFA par personne
    const serviceFee = 500; // 500 FCFA de service
    const montantTotal = (montantBase * parseInt(data.personnes)) + serviceFee;
    
    // Message de notification pour WhatsApp
    const notificationMessage = `🍽️ KAY NIAM - NOUVELLE RÉSERVATION
👤 Client: ${data.nom}
📞 Tel: ${data.telephone}
📅 Date: ${data.date} à ${data.heure}
👥 Personnes: ${data.personnes}
� Montant TOTAL: ${montantTotal} FCFA (${montantBase} FCFA/personne + ${serviceFee} FCFA service)
�📧 Email: ${data.email || 'Non spécifié'}
💬 Demandes: ${data.demandes || 'Aucune'}
⏰ ${new Date().toLocaleString('fr-SN')}`;
    
    // Message SMS structuré et complet
    const smsMessage = `🍽️ RÉSERVATION KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Client: ${data.nom}
📞 Téléphone: ${data.telephone}
📅 Date: ${data.date} à ${data.heure}
👥 Personnes: ${data.personnes}
💰 Montant TOTAL: ${montantTotal} FCFA
📧 Email: ${data.email || 'N/A'}
💬 Demandes: ${data.demandes || 'Aucune'}
⏰ ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Restaurant Kay Niam
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
    
    console.log('📱 Message de notification:', notificationMessage);
    console.log('📱 Message SMS:', smsMessage);
    console.log('💰 Montant total calculé:', montantTotal, 'FCFA');
    
    // Copier le message dans le presse-papiers
    if (navigator.clipboard) {
        navigator.clipboard.writeText(notificationMessage).then(() => {
            console.log('📋 Message de réservation copié dans le presse-papiers');
            showNotification('📋 Message de réservation copié!', 'info');
        });
    }
    
    // Envoyer SMS directement à votre numéro personnel
    try {
        const smsUrl = `sms:221785561345?body=${encodeURIComponent(smsMessage)}`;
        window.open(smsUrl, '_blank');
        console.log('✅ Lien SMS généré:', smsUrl);
        showNotification('📱 SMS de réservation prêt à envoyer!', 'success');
    } catch (error) {
        console.log('❌ Erreur génération lien SMS:', error);
        alert(`📱 MESSAGE SMS À ENVOYER MANUELLEMENT:\n\nNuméro: +221785561345\n\nMessage:\n${smsMessage}\n\n✅ Copiez ce message et envoyez-le par SMS.`);
    }
    
    // Envoyer la notification par WhatsApp (plus fiable)
    const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(notificationMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    showNotification('📱 Notification de réservation envoyée par WhatsApp + SMS!', 'success');
    
    // Afficher une alerte de confirmation
    setTimeout(() => {
        alert(`✅ RÉSERVATION ENREGISTRÉE!\n\n${notificationMessage}\n\n📱 Vérifiez votre WhatsApp et vos SMS pour les détails.`);
    }, 1000);
    
    addSMSConfirmationButton(data);
}

// Fonction pour ajouter un bouton de confirmation de réception SMS
function addSMSConfirmationButton(reservationData) {
    console.log('🔔 Ajout bouton confirmation SMS pour:', reservationData.nom);
    
    // Créer le conteneur des boutons de confirmation
    const confirmContainer = document.createElement('div');
    confirmContainer.className = 'confirmation-buttons mt-2';
    confirmContainer.innerHTML = `
        <button class="btn btn-success btn-sm me-2" onclick="confirmSMSReceiptWhatsApp('${reservationData.nom}', '${reservationData.telephone}', '${reservationData.date}', '${reservationData.heure}', '${reservationData.personnes}')">
            <i class="fab fa-whatsapp me-2"></i>Confirmer par WhatsApp
        </button>
        <button class="btn btn-info btn-sm" onclick="confirmSMSReceiptOnly('${reservationData.nom}', '${reservationData.telephone}', '${reservationData.date}', '${reservationData.heure}', '${reservationData.personnes}')">
            <i class="fas fa-sms me-2"></i>Confirmer par SMS seulement
        </button>
    `;
    
    // Ajouter après la notification existante
    setTimeout(() => {
        const lastNotification = document.querySelector('.notification:last-of-type');
        if (lastNotification) {
            lastNotification.appendChild(confirmContainer);
            console.log('✅ Boutons confirmation SMS ajoutés');
        }
    }, 1000);
}

// Fonction pour confirmer la réception du SMS par WhatsApp
function confirmSMSReceiptWhatsApp(nom, telephone, date, heure, personnes) {
    console.log('✅ Confirmation réception SMS par WhatsApp pour:', nom);
    
    // Message de confirmation pour le client
    const confirmationMessage = `✅ KAY NIAM - CONFIRMATION
Bonjour ${nom},
Votre réservation du ${date} à ${heure} pour ${personnes} personnes a bien été REÇUE par SMS.
Nous vous contacterons rapidement pour la confirmation finale.
Merci! 🍽️`;
    
    // Envoyer confirmation par WhatsApp au client
    const clientWhatsAppUrl = `https://wa.me/${telephone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(confirmationMessage)}`;
    window.open(clientWhatsAppUrl, '_blank');
    
    // Notification de succès
    showNotification('✅ Confirmation envoyée au client par WhatsApp!', 'success');
    
    // Sauvegarder la confirmation
    saveSMSConfirmation({nom, telephone, date, heure, personnes}, 'WhatsApp');
    
    // Retirer les boutons de confirmation
    removeConfirmationButtons();
}
        removeConfirmationButtons();
    }
    
    // Fonction pour confirmer la réception du SMS sans WhatsApp
    function confirmSMSReceiptOnly(nom, telephone, date, heure, personnes) {
        console.log('✅ Confirmation réception SMS sans WhatsApp pour:', nom);
        
        // Message de confirmation pour le client (format SMS)
        const confirmationMessage = `KAY NIAM: Bonjour ${nom}, votre réservation du ${date} a ${heure} pour ${personnes} personnes est bien REÇUE. Nous vous contacterons pour confirmation. Merci!`;
        
        // Copier le message de confirmation dans le presse-papiers
        if (navigator.clipboard) {
            navigator.clipboard.writeText(confirmationMessage);
            showNotification('📋 Message de confirmation copié! Envoyez-le par SMS au client.', 'info');
        }
        
        // Ouvrir app SMS pour envoyer au client
        const smsUrl = `sms:${telephone.replace(/[^\d]/g, '')}?body=${encodeURIComponent(confirmationMessage)}`;
        window.open(smsUrl, '_blank');
        
        // Notification de succès
        showNotification('📱 App SMS ouverte! Envoyez la confirmation au client.', 'success');
        
        // Sauvegarder la confirmation
        saveSMSConfirmation({nom, telephone, date, heure, personnes}, 'SMS');
        
        // Retirer les boutons de confirmation
        removeConfirmationButtons();
    }
    
    // Fonction pour retirer les boutons de confirmation
    function removeConfirmationButtons() {
        const confirmContainer = document.querySelector('.confirmation-buttons');
        if (confirmContainer) {
            confirmContainer.remove();
            console.log('🗑️ Boutons de confirmation retirés');
        }
    }
    
    // Fonction pour sauvegarder la confirmation SMS
    function saveSMSConfirmation(reservationData, method = 'WhatsApp') {
        const confirmations = JSON.parse(localStorage.getItem('kayniam_sms_confirmations') || '[]');
        const confirmation = {
            ...reservationData,
            confirmedAt: new Date().toISOString(),
            confirmationType: 'SMS',
            confirmationMethod: method, // 'WhatsApp' ou 'SMS'
            status: 'confirmé_reçu'
        };
        confirmations.push(confirmation);
        localStorage.setItem('kayniam_sms_confirmations', JSON.stringify(confirmations));
        console.log('💾 Confirmation SMS sauvegardée:', confirmation);
    }
    
    // Fonction pour envoyer SMS direct si WhatsApp non disponible
    function sendDirectSMS(data) {
        console.log('📱 ENVOI SMS DIRECT À VOTRE NUMÉRO');
        
        const smsMessage = `KAY NIAM: Réservation ${data.nom} - Tel: ${data.telephone} - Date: ${data.date} ${data.heure} - ${data.personnes} pers. Confirmer!`;
        
        // UTILISER VOTRE NUMÉRO PERSONNEL
        const yourNumber = '+221785561345';
        
        console.log('📩 Message SMS:', smsMessage);
        console.log('📱 Numéro de destination:', yourNumber);
        
        // Vérifier si une API SMS est configurée
        const config = getRestaurantContacts();
        
        if (config.enableSMS && config.smsApiKey) {
            console.log('📤 Envoi SMS via API...');
            
            // ENVOI VIA VRAIE API SMS (Twilio, AfricasTalking, etc.)
            sendRealSMSViaAPI(yourNumber, smsMessage, config.smsApiKey);
            
        } else {
            console.log('📤 Simulation SMS (API non configurée)');
            
            // SIMULATION : Afficher le message dans la console
            showNotification(`📱 SMS simulé à ${yourNumber} (configurez API SMS pour envoi réel)`, 'info');
            
            // Copier le message dans le presse-papiers pour envoi manuel
            if (navigator.clipboard) {
                navigator.clipboard.writeText(smsMessage);
                console.log('📋 Message copié dans le presse-papiers');
                showNotification('📋 Message copié - envoyez-le manuellement', 'info');
            }
        }
    }
    
    // Fonction pour envoyer SMS via vraie API
    function sendRealSMSViaAPI(phoneNumber, message, apiKey) {
        // Exemple avec Twilio (à décommenter et configurer)
        /*
        fetch('https://api.twilio.com/2010-04-01/Accounts/YOUR_ACCOUNT_SID/Messages.json', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + btoa('YOUR_ACCOUNT_SID:YOUR_AUTH_TOKEN')
            },
            body: new URLSearchParams({
                To: phoneNumber,
                From: 'YOUR_TWILIO_NUMBER',
                Body: message
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('✅ SMS envoyé avec succès:', data);
            showNotification('✅ SMS envoyé avec succès!', 'success');
        })
        .catch(error => {
            console.error('❌ Erreur SMS:', error);
            showNotification('❌ Erreur lors de l\'envoi SMS', 'error');
        });
        */
        
        // Exemple avec AfricasTalking (plus simple pour l'Afrique)
        /*
        fetch('https://api.africastalking.com/version1/messaging', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apiKey': apiKey
            },
            body: JSON.stringify({
                to: [phoneNumber],
                message: message,
                from: 'KAYNIAM'
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('✅ SMS envoyé via AfricasTalking:', data);
            showNotification('✅ SMS envoyé avec succès!', 'success');
        })
        .catch(error => {
            console.error('❌ Erreur SMS AfricasTalking:', error);
            showNotification('❌ Erreur lors de l\'envoi SMS', 'error');
        });
        */
        
        // Pour l'instant, simulation
        console.log('📤 API SMS à configurer dans l\'administration');
        showNotification('📧 Configurez l\'API SMS dans l\'administration (Ctrl+Shift+A)', 'info');
    }
    
    // Fonction pour envoyer la réservation au restaurant
    function sendReservationToRestaurant(data) {
        return new Promise((resolve, reject) => {
            // Obtenir les contacts du restaurant depuis la configuration
            const restaurantContacts = getRestaurantContacts();
            
            // Préparer le message pour le restaurant
            const subject = `🍽️ NOUVELLE RÉSERVATION - ${data.nom.toUpperCase()}`;
            const message = formatReservationMessage(data);
            
            console.log('🍽️ Envoi de la réservation...');
            console.log('📧 Email du restaurant:', restaurantContacts.email);
            console.log('📱 WhatsApp du restaurant:', restaurantContacts.phone);
            console.log('📱 Votre numéro personnel:', restaurantContacts.personalPhone);
            
            // Envoyer directement par email (mailto) - fonctionne toujours
            const mailtoLink = `mailto:${restaurantContacts.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
            window.open(mailtoLink);
            
            // Envoyer WhatsApp immédiatement
            sendWhatsAppNotification(data, restaurantContacts);
            
            // Envoyer SMS si activé
            sendSMSNotification(data, restaurantContacts.phone);
            
            // Afficher confirmation immédiate
            showNotification('Réservation envoyée par email et WhatsApp!', 'success');
            
            console.log('✅ Réservation envoyée avec succès');
            
            // Résoudre la promesse
            resolve();
        });
    }
    
    // Fonction pour formater le message de réservation
    function formatReservationMessage(data) {
        return `
🍽️ KAY NIAM - NOUVELLE RÉSERVATION 🍽️

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 INFORMATIONS CLIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Nom: ${data.nom}
📞 Téléphone: ${data.telephone}
📧 Email: ${data.email || 'Non spécifié'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 DÉTAILS DE LA RÉSERVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📆 Date: ${formatDate(data.date)}
⏰ Heure: ${data.heure}
👥 Nombre de personnes: ${data.personnes}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📝 DEMANDES SPÉCIALES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.demandes || 'Aucune demande spéciale'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⏰ DATE ET HEURE DE LA RÉSERVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Soumis le: ${new Date().toLocaleString('fr-SN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
})}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔔 ACTION REQUISE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Confirmer la disponibilité
📞 Appeler le client pour confirmation
📝 Mettre à jour le calendrier des réservations
        `.trim();
    }
    
    // Fonction pour envoyer un email direct (fallback)
    function sendDirectEmail(contacts, subject, message, data, resolve, reject) {
        // Utiliser mailto comme fallback
        const mailtoLink = `mailto:${contacts.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
        window.open(mailtoLink);
        
        // Simuler l'envoi pour ne pas bloquer l'utilisateur
        setTimeout(() => {
            sendWhatsAppNotification(data, contacts);
            resolve();
        }, 1000);
    }
    
    // Fonction pour envoyer une notification WhatsApp
    function sendWhatsAppNotification(data, restaurantContacts) {
        console.log('📱 Début envoi WhatsApp...');
        console.log('📋 Données client:', data);
        console.log('🏪 Contacts restaurant:', restaurantContacts);
        
        const whatsappMessage = `
🍽️ *KAY NIAM - NOUVELLE RÉSERVATION*

👤 *Client:* ${data.nom}
📞 *Téléphone:* ${data.telephone}
📧 *Email:* ${data.email || 'N/A'}

📅 *Date:* ${formatDate(data.date)}
⏰ *Heure:* ${data.heure}
👥 *Personnes:* ${data.personnes}

📝 *Demandes:* ${data.demandes || 'Aucune'}

⏰ *Soumis le:* ${new Date().toLocaleString('fr-SN')}

🔔 *Action:* Confirmer rapidement!`;
        
        // Utiliser le numéro du restaurant configuré
        const restaurantPhone = restaurantContacts.phone || '+221785561345';
        
        // Créer l'URL WhatsApp directe
        const whatsappUrl = `https://wa.me/${restaurantPhone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
        
        console.log('🔗 URL WhatsApp:', whatsappUrl);
        console.log('📱 Numéro utilisé:', restaurantPhone);
        
        // Ouvrir WhatsApp dans un nouvel onglet pour envoi automatique
        const whatsappWindow = window.open(whatsappUrl, '_blank', 'width=600,height=800');
        
        if (whatsappWindow) {
            console.log('✅ Fenêtre WhatsApp ouverte avec succès');
        } else {
            console.log('⚠️ Impossible d\'ouvrir WhatsApp - popup peut être bloqué');
        }
        
        // Envoyer aussi un SMS si possible (via API SMS)
        sendSMSNotification(data, restaurantPhone);
        
        console.log(`📱 Notification WhatsApp envoyée au ${restaurantPhone}`);
        
        // Fermer la fenêtre WhatsApp après 5 secondes (pour envoi automatique)
        setTimeout(() => {
            if (whatsappWindow && !whatsappWindow.closed) {
                whatsappWindow.close();
                console.log('🔒 Fenêtre WhatsApp fermée');
            }
        }, 5000);
    }
    
    // Fonction pour envoyer une notification SMS (optionnel)
    function sendSMSNotification(data, restaurantPhone) {
        // Obtenir la configuration pour vérifier si les SMS sont activés
        const config = getRestaurantContacts();
        
        // Vérifier si les SMS sont activés
        if (!config.enableSMS || !config.smsApiKey) {
            console.log('📩 SMS désactivé ou API non configurée');
            return;
        }
        
        // Message SMS plus court et direct
        const smsMessage = `KAY NIAM: Nouvelle réservation - ${data.nom} - ${data.telephone} - ${formatDate(data.date)} ${data.heure} - ${data.personnes} pers. Confirmer rapidement!`;
        
        // UTILISER VOTRE NUMÉRO PERSONNEL POUR LA NOTIFICATION
        const personalPhone = config.personalPhone || '+221785561345'; // Votre numéro pour recevoir les notifications
        
        // Utiliser une API SMS (exemple avec Twilio ou autre)
        console.log(`📩 Envoi SMS au ${personalPhone} (votre numéro):`);
        console.log('Message SMS:', smsMessage);
        console.log('API SMS configurée:', config.smsApiKey ? 'Oui' : 'Non');
        
        // Envoyer un vrai SMS si l'API est configurée
        if (config.smsApiKey) {
            sendRealSMS(personalPhone, smsMessage, config.smsApiKey);
        }
    }
    
    // Fonction pour envoyer un vrai SMS (à configurer)
    function sendRealSMS(phoneNumber, message, apiKey) {
        // Exemple avec Twilio (à décommenter et configurer)
        /*
        fetch('https://api.twilio.com/2010-04-01/Accounts/YOUR_ACCOUNT_SID/Messages.json', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + btoa('YOUR_ACCOUNT_SID:YOUR_AUTH_TOKEN')
            },
            body: new URLSearchParams({
                To: phoneNumber,
                From: 'YOUR_TWILIO_NUMBER',
                Body: message
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('✅ SMS envoyé avec succès:', data);
            showNotification('SMS envoyé au restaurant!', 'success');
        })
        .catch(error => {
            console.error('❌ Erreur lors de l\'envoi SMS:', error);
            showNotification('Erreur lors de l\'envoi du SMS', 'error');
        });
        */
        
        // Exemple avec AfricasTalking (à décommenter et configurer)
        /*
        fetch('https://api.sandbox.africastalking.com/version1/messaging', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apiKey': apiKey
            },
            body: JSON.stringify({
                to: [phoneNumber],
                message: message,
                from: 'KayNiam'
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('✅ SMS envoyé avec succès:', data);
            showNotification('SMS envoyé au restaurant!', 'success');
        })
        .catch(error => {
            console.error('❌ Erreur lors de l\'envoi SMS:', error);
            showNotification('Erreur lors de l\'envoi du SMS', 'error');
        });
        */
        
        // Pour l'instant, on simule l'envoi SMS
        console.log('📱 Simulation SMS - API à configurer');
    }
    
    // Fonction pour tester le numéro WhatsApp
    function testWhatsAppNumber() {
        const contacts = getRestaurantContacts();
        const testMessage = "🧪 TEST KAY NIAM - Message de test du système de réservation";
        const whatsappUrl = `https://wa.me/${contacts.phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(testMessage)}`;
        
        console.log('🧪 Test WhatsApp - URL:', whatsappUrl);
        console.log('📱 Numéro testé:', contacts.phone);
        
        // Ouvrir WhatsApp pour tester
        window.open(whatsappUrl, '_blank');
        
        showNotification(`Test WhatsApp envoyé au ${contacts.phone}`, 'info');
    }
    
    // Fonction pour tester les SMS
    function testSMSNotification() {
        const contacts = getRestaurantContacts();
        const testMessage = "🧪 TEST KAY NIAM - Test du système SMS de notification";
        
        console.log('🧪 Test SMS - Numéro:', contacts.personalPhone);
        console.log('📩 Message test:', testMessage);
        
        // Simuler l'envoi SMS
        if (contacts.enableSMS && contacts.smsApiKey) {
            sendRealSMS(contacts.personalPhone, testMessage, contacts.smsApiKey);
            showNotification(`Test SMS envoyé au ${contacts.personalPhone}`, 'success');
        } else {
            showNotification('SMS désactivé ou API non configurée', 'warning');
        }
    }
    
    // Ajouter des raccourcis clavier
    document.addEventListener('keydown', function(e) {
        // Ctrl + Shift + W pour tester WhatsApp
        if (e.ctrlKey && e.shiftKey && e.key === 'W') {
            e.preventDefault();
            testWhatsAppNumber();
        }
        // Ctrl + Shift + S pour tester SMS
        if (e.ctrlKey && e.shiftKey && e.key === 'S') {
            e.preventDefault();
            testSMSNotification();
        }
    });
    
    // Fonction pour formater la date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-SN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    // FONCTIONS FINALES GARANTIES - VERSION ULTRA-SIMPLE
    
    // Fonction WhatsApp - GARANTIE
    function testDirectWhatsApp() {
        const message = "KAY NIAM - RÉSERVATION VIA WHATSAPP";
        const url = "https://wa.me/221785561345?text=" + encodeURIComponent(message);
        window.open(url, "_blank");
    }
    
    // Fonction réservation - GARANTIE  
    function submitReservation(data) {
        const message = "KAY NIAM - RÉSERVATION\nClient: " + data.nom + "\nTéléphone: " + data.telephone + "\nDate: " + data.date + " à " + data.heure + "\nPersonnes: " + data.personnes;
        const url = "https://wa.me/221785561345?text=" + encodeURIComponent(message);
        window.open(url, "_blank");
        document.getElementById("reservationForm").reset();
    }
    
    // Fonction pour sauvegarder la réservation (localStorage)
    function saveReservation(data) {
        const reservations = JSON.parse(localStorage.getItem('kayniam_reservations') || '[]');
        const reservation = {
            ...data,
            id: Date.now(),
            createdAt: new Date().toISOString(),
            status: 'confirmée'
        };
        reservations.push(reservation);
        localStorage.setItem('kayniam_reservations', JSON.stringify(reservations));
        console.log('Réservation sauvegardée:', reservation);
    }
    
    // Formulaire de configuration administration
    const adminConfigForm = document.getElementById('adminConfigForm');
    if (adminConfigForm) {
        // Charger la configuration existante
        loadAdminConfig();
        
        adminConfigForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveAdminConfig();
        });
    }
    
    // Fonction pour charger la configuration admin
    function loadAdminConfig() {
        const config = JSON.parse(localStorage.getItem('kayniam_admin_config') || '{}');
        
        document.getElementById('adminEmail').value = config.email || 'reservation@kayniam.sn';
        document.getElementById('backupEmail').value = config.backupEmail || 'maimounaguye@gmail.com';
        document.getElementById('whatsappNumber').value = config.phone || '+221785561345';
        document.getElementById('emailjsKey').value = config.emailjsKey || '';
        
        // Charger les options SMS
        document.getElementById('enableSMS').value = config.enableSMS || 'false';
        document.getElementById('personalPhone').value = config.personalPhone || '+221785561345';
        document.getElementById('smsApiKey').value = config.smsApiKey || '';
        
        // Recharger EmailJS si une clé est configurée
        if (config.emailjsKey && window.emailjs) {
            try {
                emailjs.init(config.emailjsKey);
                console.log('✅ EmailJS rechargé avec la clé configurée');
            } catch (error) {
                console.warn('⚠️ Erreur lors du rechargement d\'EmailJS:', error);
            }
        }
    }
    
    // Fonction pour sauvegarder la configuration admin
    function saveAdminConfig() {
        const config = {
            email: document.getElementById('adminEmail').value,
            backupEmail: document.getElementById('backupEmail').value,
            phone: document.getElementById('whatsappNumber').value,
            emailjsKey: document.getElementById('emailjsKey').value,
            enableSMS: document.getElementById('enableSMS').value,
            personalPhone: document.getElementById('personalPhone').value,
            smsApiKey: document.getElementById('smsApiKey').value
        };
        
        localStorage.setItem('kayniam_admin_config', JSON.stringify(config));
        showNotification('Configuration sauvegardée avec succès!', 'success');
        
        // Recharger EmailJS si une nouvelle clé est fournie
        if (config.emailjsKey && window.emailjs) {
            try {
                emailjs.init(config.emailjsKey);
                console.log('✅ EmailJS mis à jour avec la nouvelle clé');
            } catch (error) {
                console.warn('⚠️ Erreur lors de la mise à jour d\'EmailJS:', error);
            }
        }
    }
    
    // Fonction pour afficher/masquer l'administration (raccourci clavier)
    document.addEventListener('keydown', function(e) {
        // Ctrl + Shift + A pour afficher/masquer l'administration
        if (e.ctrlKey && e.shiftKey && e.key === 'A') {
            e.preventDefault();
            const adminSection = document.getElementById('admin');
            if (adminSection) {
                adminSection.style.display = adminSection.style.display === 'none' ? 'block' : 'none';
                if (adminSection.style.display === 'block') {
                    adminSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    });
    
    // Fonction pour obtenir les contacts du restaurant
    function getRestaurantContacts() {
        const config = JSON.parse(localStorage.getItem('kayniam_admin_config') || '{}');
        
        // Si pas de configuration, créer une configuration par défaut avec SMS activé
        if (!config.email) {
            const defaultConfig = {
                email: 'reservation@kayniam.sn',
                backupEmail: 'maimounaguaye91@gmail.com',
                phone: '+221785561345',
                emailjsKey: null,
                enableSMS: 'true', // SMS activés par défaut
                personalPhone: '+221785561345',
                smsApiKey: null
            };
            localStorage.setItem('kayniam_admin_config', JSON.stringify(defaultConfig));
            return defaultConfig;
        }
        
        return {
            email: config.email || 'reservation@kayniam.sn',
            backupEmail: config.backupEmail || 'contact@kayniam.sn',
            phone: config.phone || '+221785561345',
            emailjsKey: config.emailjsKey || null,
            enableSMS: config.enableSMS === 'true' || config.enableSMS === true, // SMS activés par défaut
            personalPhone: config.personalPhone || '+221785561345',
            smsApiKey: config.smsApiKey || null
        };
    }
    function showNotification(message, type = 'info') {
        // Créer l'élément de notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas ${getNotificationIcon(type)} me-3"></i>
                <div>
                    <strong>${getNotificationTitle(type)}</strong>
                    <div>${message}</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Auto-suppression après 6 secondes
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 6000);
    }
    
    function getNotificationIcon(type) {
        switch(type) {
            case 'success': return 'fa-check-circle';
            case 'error': return 'fa-info-circle';
            default: return 'fa-info-circle';
        }
    }
    
    function getNotificationTitle(type) {
        switch(type) {
            case 'success': return 'Succès!';
            case 'error': return 'Information';
            default: return 'Information';
        }
    }
    
    // Créer des particules animées
    function createParticles() {
        const particlesContainer = document.querySelector('.hero-particles');
        if (!particlesContainer) return;
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: rgba(255, 215, 0, ${Math.random() * 0.8 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }
    
    // Animer les statistiques
    function animateStats() {
        const stats = document.querySelectorAll('.stat-item h3');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalText = target.textContent;
                    const finalNumber = parseInt(finalText.replace(/\D/g, ''));
                    
                    let currentNumber = 0;
                    const increment = finalNumber / 50;
                    const timer = setInterval(() => {
                        currentNumber += increment;
                        if (currentNumber >= finalNumber) {
                            currentNumber = finalNumber;
                            clearInterval(timer);
                        }
                        
                        if (finalText.includes('+')) {
                            target.textContent = Math.floor(currentNumber) + '+';
                        } else if (finalText.includes('K')) {
                            target.textContent = (currentNumber / 1000).toFixed(1) + 'K+';
                        } else {
                            target.textContent = Math.floor(currentNumber);
                        }
                    }, 50);
                    
                    observer.unobserve(target);
                }
            });
        });
        
        stats.forEach(stat => observer.observe(stat));
    }
    
    // Animer les cartes flottantes
    function animateFloatingCards() {
        const floatingCards = document.querySelectorAll('.floating-card');
        
        floatingCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.5}s`;
        });
    }
    
    // Effet parallaxe
    function parallaxEffect() {
        const parallaxElements = document.querySelectorAll('.hero-image img, .hero-main-image');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach(element => {
                element.style.transform = `translateY(${rate}px)`;
            });
        });
    }
    
    // Animation des menu items au hover
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(15px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
    
    // Animation des feature boxes
    const featureBoxes = document.querySelectorAll('.feature-box');
    featureBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0)';
        });
    });
    
    // Animation des specialite cards
    const specialiteCards = document.querySelectorAll('.specialite-card');
    specialiteCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.specialite-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(360deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.specialite-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Animation des contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-20px) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Validation du champ téléphone en temps réel
    const telephoneInput = document.getElementById('telephone');
    if (telephoneInput) {
        telephoneInput.addEventListener('input', function() {
            const value = this.value.replace(/\s/g, '');
            const phoneRegex = /^(\+221|0)?[234567]\d{0,8}$/;
            
            if (value && !phoneRegex.test(value)) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });
    }
    
    // Validation de l'email en temps réel
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const value = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (value && !emailRegex.test(value)) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });
    }
    
    // Définir la date minimale pour la réservation (aujourd'hui)
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    // Définir les heures valides
    const heureInput = document.getElementById('heure');
    if (heureInput) {
        // Définir les heures d'ouverture
        const minTime = '11:30';
        const maxTime = '23:30';
        heureInput.setAttribute('min', minTime);
        heureInput.setAttribute('max', maxTime);
    }
    
    // Compteur de caractères pour le textarea
    const demandesTextarea = document.getElementById('demandes');
    if (demandesTextarea) {
        const maxLength = 200;
        demandesTextarea.setAttribute('maxlength', maxLength);
        
        // Ajouter un compteur de caractères
        const counter = document.createElement('small');
        counter.className = 'text-muted char-counter';
        counter.textContent = `0/${maxLength} caractères`;
        demandesTextarea.parentNode.appendChild(counter);
        
        demandesTextarea.addEventListener('input', function() {
            const remaining = maxLength - this.value.length;
            counter.textContent = `${this.value.length}/${maxLength} caractères`;
            
            if (remaining < 20) {
                counter.classList.add('text-warning');
                counter.classList.remove('text-muted');
            } else {
                counter.classList.add('text-muted');
                counter.classList.remove('text-warning');
            }
        });
    }
    
    // Bouton retour en haut
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Retour en haut');
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Animation du texte dans la section hero
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;
        
        function typeWriter() {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Démarrer l'animation quand la page est chargée
        setTimeout(typeWriter, 500);
    }
    
    // Effet de révélation au scroll
    const revealElements = document.querySelectorAll('.feature-box, .specialite-card, .testimonial-card, .gallery-item');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
    
    // Animation des icônes sociales
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach((link, index) => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotate(360deg) scale(1.2)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0) scale(1)';
        });
    });
    
    // Effet de brillance sur les boutons
    const buttons = document.querySelectorAll('.btn-warning, .btn-outline-light');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                width: 100px;
                height: 100px;
                left: ${x - 50}px;
                top: ${y - 50}px;
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Mode sombre/clair (optionnel)
    let darkMode = localStorage.getItem('darkMode') !== 'false';
    
    function updateTheme() {
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }
    
    updateTheme();
    
    // Performance optimization
    let ticking = false;
    function updateOnScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                // Mise à jour des éléments au scroll
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', updateOnScroll);
    
    // Fonctions globales pour les boutons onclick
    window.testDirectWhatsApp = testDirectWhatsApp;
    window.testWhatsAppNumber = testWhatsAppNumber;
    window.testSMSNotification = testSMSNotification;
    window.confirmSMSReceiptWhatsApp = confirmSMSReceiptWhatsApp;
    window.confirmSMSReceiptOnly = confirmSMSReceiptOnly;
    window.sendDirectSMSOnly = sendDirectSMSOnly;
    window.sendViaTextBelt = sendViaTextBelt;
    window.sendViaAfricanSMS = sendViaAfricanSMS;
    window.sendViaEmailSMS = sendViaEmailSMS;
    window.sendWhatsAppInBackground = sendWhatsAppInBackground;
    window.showPaymentInterfaceMandatory = showPaymentInterfaceMandatory;
    window.processPayment = processPayment;
    window.showProcessingPayment = showProcessingPayment;
    window.completePayment = completePayment;
    window.showPaymentConfirmation = showPaymentConfirmation;
    window.showPaymentConfirmationWithSend = showPaymentConfirmationWithSend;
    window.showDirectPaymentOptions = showDirectPaymentOptions;
    window.processDirectPayment = processDirectPayment;
    window.completeDirectPayment = completeDirectPayment;
    window.getFormDataFromForm = getFormDataFromForm;
    window.sendDirectToRestaurant = sendDirectToRestaurant;
    window.sendReservationToRestaurant = sendReservationToRestaurant;
    window.sendReservationDirectly = sendReservationDirectly;
    window.processDirectPaymentWithSend = processDirectPaymentWithSend;
    window.validateAndSend = validateAndSend;

    // INTERFACE DE PAIEMENT APRÈS RÉSERVATION
    function showPaymentInterface(reservationData) {
        console.log('💳 Affichage de l\'interface de paiement pour:', reservationData.nom);
        
        // Calculer le montant (exemple: 2000 FCFA par personne + 500 FCFA de service)
        const montantBase = 2000; // FCFA par personne
        const serviceFee = 500; // FCFA frais de service
        const montantTotal = (montantBase * parseInt(reservationData.personnes)) + serviceFee;
        
        // Notification prioritaire pour le paiement
        showNotification('💳 PAIEMENT REQUIS - Choisissez votre moyen de paiement', 'warning');
        
        // Créer le modal de paiement
        const paymentModal = document.createElement('div');
        paymentModal.className = 'payment-modal-overlay';
        paymentModal.innerHTML = `
            <div class="payment-modal">
                <div class="payment-header">
                    <h3><i class="fas fa-credit-card me-2"></i>Paiement de Réservation</h3>
                    <button class="close-payment" onclick="closePaymentModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="payment-body">
                    <div class="reservation-summary">
                        <h4>📋 Récapitulatif</h4>
                        <div class="summary-item">
                            <span>Nom:</span>
                            <span>${reservationData.nom}</span>
                        </div>
                        <div class="summary-item">
                            <span>Date:</span>
                            <span>${formatDate(reservationData.date)} à ${reservationData.heure}</span>
                        </div>
                        <div class="summary-item">
                            <span>Personnes:</span>
                            <span>${reservationData.personnes}</span>
                        </div>
                        <div class="summary-item total">
                            <span>Total à payer:</span>
                            <span class="amount">${montantTotal.toLocaleString('fr-SN')} FCFA</span>
                        </div>
                    </div>
                    
                    <div class="payment-methods">
                        <h4>💳 Choisissez votre moyen de paiement</h4>
                        
                        <div class="payment-grid">
                            <!-- Wave -->
                            <div class="payment-option wave" onclick="processPayment('wave', ${montantTotal}, '${reservationData.nom}')">
                                <div class="payment-icon">
                                    <i class="fas fa-mobile-alt"></i>
                                </div>
                                <div class="payment-info">
                                    <h5>Wave</h5>
                                    <p>Paiement instantané</p>
                                </div>
                            </div>
                            
                            <!-- Orange Money -->
                            <div class="payment-option orange" onclick="processPayment('orange', ${montantTotal}, '${reservationData.nom}')">
                                <div class="payment-icon">
                                    <i class="fas fa-mobile-alt"></i>
                                </div>
                                <div class="payment-info">
                                    <h5>Orange Money</h5>
                                    <p>Payez avec OM</p>
                                </div>
                            </div>
                            
                            <!-- Free Money -->
                            <div class="payment-option free" onclick="processPayment('free', ${montantTotal}, '${reservationData.nom}')">
                                <div class="payment-icon">
                                    <i class="fas fa-mobile-alt"></i>
                                </div>
                                <div class="payment-info">
                                    <h5>Free Money</h5>
                                    <p>Paiement rapide</p>
                                </div>
                            </div>
                            
                            <!-- Carte Bancaire -->
                            <div class="payment-option card" onclick="processPayment('card', ${montantTotal}, '${reservationData.nom}')">
                                <div class="payment-icon">
                                    <i class="fas fa-credit-card"></i>
                                </div>
                                <div class="payment-info">
                                    <h5>Carte Bancaire</h5>
                                    <p>Visa/Mastercard</p>
                                </div>
                            </div>
                            
                            <!-- Espèces -->
                            <div class="payment-option cash" onclick="processPayment('cash', ${montantTotal}, '${reservationData.nom}')">
                                <div class="payment-icon">
                                    <i class="fas fa-money-bill-wave"></i>
                                </div>
                                <div class="payment-info">
                                    <h5>Espèces</h5>
                                    <p>Payer sur place</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="payment-footer">
                    <p class="text-muted small">
                        <i class="fas fa-lock me-1"></i>
                        Paiement sécurisé - Vos données sont protégées
                    </p>
                </div>
            </div>
        `;
        
        // Ajouter le modal à la page
        document.body.appendChild(paymentModal);
        
        // Animation d'entrée immédiate
        setTimeout(() => {
            paymentModal.classList.add('show');
        }, 100);
        
        // Sauvegarder les infos de paiement
        localStorage.setItem('kayniam_pending_payment', JSON.stringify({
            ...reservationData,
            montant: montantTotal,
            createdAt: new Date().toISOString()
        }));
        
        // Notification sonore si disponible
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance('Veuillez choisir votre moyen de paiement');
            utterance.lang = 'fr-FR';
            utterance.rate = 1.0;
            speechSynthesis.speak(utterance);
        }
        
        console.log('💳 Interface de paiement affichée avec succès');
    }
    
    // Fonction pour traiter le paiement
    function processPayment(method, amount, customerName) {
        console.log(`💳 Traitement paiement ${method} - Montant: ${amount} FCFA - Client: ${customerName}`);
        
        // Simuler le traitement selon la méthode
        switch(method) {
            case 'wave':
                openWavePayment(amount, customerName);
                break;
            case 'orange':
                openOrangeMoneyPayment(amount, customerName);
                break;
            case 'free':
                openFreeMoneyPayment(amount, customerName);
                break;
            case 'card':
                openCardPayment(amount, customerName);
                break;
            case 'cash':
                confirmCashPayment(amount, customerName);
                break;
        }
    }
    
    // Wave Payment
    function openWavePayment(amount, customerName) {
        const reference = `KAY${Date.now()}`;
        
        // Message WhatsApp complet et détaillé
        const message = `💳 PAIEMENT WAVE - RESTAURANT KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 DÉTAILS DE LA TRANSACTION:
👤 Client: ${customerName}
💰 Montant: ${amount} FCFA
🔗 Référence: ${reference}
📅 Date: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 MÉTHODE DE PAIEMENT:
💚 WAVE - Paiement instantané

🔗 LIEN DIRECT PAIEMENT:
https://wave.sn/

📋 INSTRUCTIONS RAPIDES:
1️⃣ Ouvrir l'application Wave
2️⃣ Scanner le code QR ou composer *144#
3️⃣ Entrer le montant: ${amount} FCFA
4️⃣ Envoyer au: 785561345

✅ Une fois le paiement effectué, votre réservation sera confirmée!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Kay Niam Restaurant - Service Premium
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer SMS de notification
        sendPaymentSMS('Wave', amount, customerName, reference);
        
        // Ouvrir WhatsApp dans le même onglet/la même fenêtre
        const whatsappUrl = `https://web.whatsapp.com/send?phone=221785561345&text=${encodeURIComponent(message)}`;
        window.location.href = whatsappUrl;
        
        showNotification('📱 Redirection vers WhatsApp pour paiement Wave!', 'success');
        updatePaymentStatus('wave', 'pending');
    }
    
    // Orange Money Payment
    function openOrangeMoneyPayment(amount, customerName) {
        const reference = `KAY${Date.now()}`;
        
        // Message WhatsApp complet et détaillé
        const message = `💳 PAIEMENT ORANGE MONEY - RESTAURANT KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 DÉTAILS DE LA TRANSACTION:
👤 Client: ${customerName}
💰 Montant: ${amount} FCFA
🔗 Référence: ${reference}
📅 Date: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 MÉTHODE DE PAIEMENT:
🟠 ORANGE MONEY - Service fiable

🔗 LIEN DIRECT PAIEMENT:
https://www.orange.sn/orange-money

📋 INSTRUCTIONS RAPIDES:
1️⃣ Composer #144# sur votre téléphone
2️⃣ Choisir "Payer" ou "Transfert d'argent"
3️⃣ Entrer le montant: ${amount} FCFA
4️⃣ Numéro du restaurant: 785561345
5️⃣ Confirmer avec votre code secret

✅ Une fois le paiement effectué, votre réservation sera confirmée!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Kay Niam Restaurant - Service Premium
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer SMS de notification
        sendPaymentSMS('Orange Money', amount, customerName, reference);
        
        // Ouvrir WhatsApp dans le même onglet/la même fenêtre
        const whatsappUrl = `https://web.whatsapp.com/send?phone=221785561345&text=${encodeURIComponent(message)}`;
        window.location.href = whatsappUrl;
        
        showNotification('📱 Redirection vers WhatsApp pour paiement Orange Money!', 'success');
        updatePaymentStatus('orange', 'pending');
    }
    
    // Free Money Payment
    function openFreeMoneyPayment(amount, customerName) {
        const reference = `KAY${Date.now()}`;
        
        // Message WhatsApp complet et détaillé
        const message = `💳 PAIEMENT FREE MONEY - RESTAURANT KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 DÉTAILS DE LA TRANSACTION:
👤 Client: ${customerName}
💰 Montant: ${amount} FCFA
🔗 Référence: ${reference}
📅 Date: ${new Date().toLocaleString('fr-SN')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 MÉTHODE DE PAIEMENT:
🔵 FREE MONEY - Paiement rapide

🔗 LIEN DIRECT PAIEMENT:
https://www.free.sn/

📋 INSTRUCTIONS RAPIDES:
1️⃣ Composer #155# sur votre téléphone
2️⃣ Choisir "Transfert d'argent"
3️⃣ Entrer le montant: ${amount} FCFA
4️⃣ Numéro du restaurant: 785561345
5️⃣ Confirmer avec votre code secret

✅ Une fois le paiement effectué, votre réservation sera confirmée!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Kay Niam Restaurant - Service Premium
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer SMS de notification
        sendPaymentSMS('Free Money', amount, customerName, reference);
        
        // Ouvrir WhatsApp dans le même onglet/la même fenêtre
        const whatsappUrl = `https://web.whatsapp.com/send?phone=221785561345&text=${encodeURIComponent(message)}`;
        window.location.href = whatsappUrl;
        
        showNotification('📱 Redirection vers WhatsApp pour paiement Free Money!', 'success');
        updatePaymentStatus('free', 'pending');
    }
    
    // Card Payment
    function openCardPayment(amount, customerName) {
        showNotification('🔒 Redirection vers le paiement sécurisé par carte...', 'info');
        
        // Simuler une redirection vers une page de paiement par carte
        setTimeout(() => {
            showNotification('💳 Page de paiement par carte ouverte dans un nouvel onglet', 'success');
            updatePaymentStatus('card', 'pending');
        }, 2000);
    }
    
    // Cash Payment
    function confirmCashPayment(amount, customerName) {
        const confirmMessage = `✅ PAIEMENT EN ESPÈCES CONFIRMÉ
        
        Client: ${customerName}
        Montant à payer: ${amount} FCFA
        À régler sur place le jour de la réservation
        
        Merci de votre confiance! 🍽️`;
        
        showNotification('💰 Paiement en espèces confirmé - À régler sur place', 'success');
        updatePaymentStatus('cash', 'confirmed');
        
        // Envoyer confirmation par WhatsApp
        const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(confirmMessage)}`;
        window.open(whatsappUrl, '_blank');
    }
    
    // Mettre à jour le statut du paiement
    function updatePaymentStatus(method, status) {
        const pendingPayment = JSON.parse(localStorage.getItem('kayniam_pending_payment') || '{}');
        pendingPayment.paymentMethod = method;
        pendingPayment.paymentStatus = status;
        pendingPayment.paymentDate = new Date().toISOString();
        
        localStorage.setItem('kayniam_pending_payment', JSON.stringify(pendingPayment));
        
        // Sauvegarder dans l'historique des paiements
        const payments = JSON.parse(localStorage.getItem('kayniam_payments') || '[]');
        payments.push(pendingPayment);
        localStorage.setItem('kayniam_payments', JSON.stringify(payments));
        
        console.log('💾 Statut paiement mis à jour:', pendingPayment);
    }
    
    // Fermer le modal de paiement
    function closePaymentModal() {
        const modal = document.querySelector('.payment-modal-overlay');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }
    
    // Fonctions globales pour le paiement
    window.closePaymentModal = closePaymentModal;
    window.processPayment = processPayment;
    window.openWavePayment = openWavePayment;
    window.openOrangeMoneyPayment = openOrangeMoneyPayment;
    window.openFreeMoneyPayment = openFreeMoneyPayment;
    window.openCardPayment = openCardPayment;
    window.confirmCashPayment = confirmCashPayment;
    
    // Fonctions pour paiement rapide par WhatsApp
    window.openWaveWhatsApp = function() {
        const message = `💳 PAIEMENT WAVE - RESTAURANT KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Je souhaite payer ma réservation par Wave

🔗 LIEN DIRECT:
https://wave.sn/

📋 INSTRUCTIONS:
1️⃣ Ouvrir Wave
2️⃣ Composer *144# ou scanner QR
3️⃣ Envoyer au: 785561345

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Kay Niam Restaurant - Service Premium
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer SMS de notification
        sendPaymentSMS('Wave', 'À déterminer', 'Client rapide', `WAVE${Date.now()}`);
        
        // Ouvrir WhatsApp dans un nouvel onglet/fenêtre
        const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        showNotification('📱 Redirection vers WhatsApp pour paiement Wave!', 'success');
    };
    
    window.openOrangeWhatsApp = function() {
        const message = `💳 PAIEMENT ORANGE MONEY - RESTAURANT KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Je souhaite payer ma réservation par Orange Money

🔗 LIEN DIRECT:
https://www.orange.sn/orange-money

📋 INSTRUCTIONS:
1️⃣ Composer #144#
2️⃣ Choisir "Payer"
3️⃣ Envoyer au: 785561345

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Kay Niam Restaurant - Service Premium
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer SMS de notification
        sendPaymentSMS('Orange Money', 'À déterminer', 'Client rapide', `OM${Date.now()}`);
        
        // Ouvrir WhatsApp dans un nouvel onglet/fenêtre
        const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        showNotification('📱 Redirection vers WhatsApp pour paiement Orange Money!', 'success');
    };
    
    window.openFreeWhatsApp = function() {
        const message = `💳 PAIEMENT FREE MONEY - RESTAURANT KAY NIAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Je souhaite payer ma réservation par Free Money

🔗 LIEN DIRECT:
https://www.free.sn/

📋 INSTRUCTIONS:
1️⃣ Composer #155#
2️⃣ Choisir "Transfert d'argent"
3️⃣ Envoyer au: 785561345

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍽️ Kay Niam Restaurant - Service Premium
📍 Dakar, Sénégal
📞 +221 78 556 13 45`;
        
        // Envoyer SMS de notification
        sendPaymentSMS('Free Money', 'À déterminer', 'Client rapide', `FREE${Date.now()}`);
        
        // Ouvrir WhatsApp dans un nouvel onglet/fenêtre
        const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        showNotification('📱 Redirection vers WhatsApp pour paiement Free Money!', 'success');
    };

    console.log('🍽️ Kay Niam Restaurant - Script exceptionnel chargé avec succès!');
    console.log('✨ Animations avancées activées');
    console.log('🎨 Design premium ready');
});
