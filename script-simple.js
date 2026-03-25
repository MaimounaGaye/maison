// VERSION SIMPLIFIÉE DU SYSTÈME DE RÉSERVATION

document.addEventListener('DOMContentLoaded', function() {
    
    // Bouton Monter en Haut
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        // Afficher/masquer le bouton selon le scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        // Action au clic
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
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
            
            console.log(' Données de réservation:', formData);
            
            // Validation simple
            if (!formData.nom || !formData.telephone || !formData.date || !formData.heure || !formData.personnes) {
                alert('Veuillez remplir tous les champs obligatoires');
                return;
            }
            
            // Envoyer la réservation
            submitSimpleReservation(formData);
        });
    }
    
    // Bouton Monter en Haut
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        // Afficher/masquer le bouton selon le scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        // Action au clic
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Fonction simple de soumission
    function submitSimpleReservation(data) {
        console.log(' Début de la réservation...');
        
        // Afficher chargement
        const submitBtn = reservationForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Envoi en cours...';
        submitBtn.disabled = true;
        
        // Créer le message
        const message = `🍽️ KAY NIAM - NOUVELLE RÉSERVATION

👤 Client: ${data.nom}
📞 Téléphone: ${data.telephone}
📧 Email: ${data.email || 'Non spécifié'}

📅 Date: ${data.date}
⏰ Heure: ${data.heure}
👥 Personnes: ${data.personnes}

📝 Demandes: ${data.demandes || 'Aucune'}

⏰ Soumis le: ${new Date().toLocaleString('fr-SN')}

🔔 Action: Confirmer rapidement!`;
        
        // Ouvrir WhatsApp
        const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(message)}`;
        console.log('📱 URL WhatsApp:', whatsappUrl);
        
        const whatsappWindow = window.open(whatsappUrl, '_blank');
        
        if (whatsappWindow) {
            console.log('✅ WhatsApp ouvert');
            alert('✅ WhatsApp ouvert! Vérifiez votre téléphone.');
        } else {
            console.log('❌ WhatsApp bloqué');
            alert('❌ WhatsApp bloqué - Autorisez les popups');
        }
        
        // Ouvrir email
        const emailUrl = `mailto:maimounaguaye91@gmail.com?subject=RÉSERVATION KAY NIAM - ${data.nom}&body=${encodeURIComponent(message)}`;
        window.open(emailUrl);
        
        // Réinitialiser
        setTimeout(() => {
            reservationForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            console.log('🎉 Réservation terminée!');
        }, 2000);
    }
    
    // Fonction de test WhatsApp
    window.testDirectWhatsApp = function() {
        console.log('🧪 Test WhatsApp...');
        
        const testMessage = `🧪 TEST KAY NIAM
Ceci est un message de test.
Si vous recevez ce message, tout fonctionne! 🎉

Test: ${new Date().toLocaleString('fr-SN')}`;
        
        const whatsappUrl = `https://wa.me/221785561345?text=${encodeURIComponent(testMessage)}`;
        window.open(whatsappUrl, '_blank');
        
        console.log('✅ Test WhatsApp envoyé');
    }
    
    console.log('✅ Système de réservation simplifié chargé!');
});
