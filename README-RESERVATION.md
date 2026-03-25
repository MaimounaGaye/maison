# 🍽️ Kay Niam Restaurant - Système de Réservation Automatisé

## 📧 Configuration des Notifications de Réservation

Le système de réservation envoie automatiquement les informations au restaurant par **Email** et **WhatsApp** dès qu'un client soumet une réservation.

### 🔧 Étapes de Configuration

#### 1. Accéder à la Configuration Admin
- Appuyez sur **Ctrl + Shift + A** pour afficher/masquer la section d'administration
- Ou accédez directement à la section `#admin` dans le code HTML

#### 2. Configurer EmailJS (Optionnel mais recommandé)
Pour recevoir des emails automatiques sans ouvrir le client mail :

1. **Créer un compte EmailJS** :
   - Allez sur [maimounaguaye91@gmail.com/](maimounaguaye91@gmail.com/)
   - Créez un compte gratuit

2. **Configurer le service email** :
   - Ajoutez votre service email (Gmail, Outlook, etc.)
   - Notez votre **Service ID**

3. **Créer un template d'email** :
   - Créez un template avec les variables suivantes :
     ```
     {{customer_name}} - Nom du client
     {{customer_phone}} - Téléphone du client
     {{customer_email}} - Email du client
     {{reservation_date}} - Date de réservation
     {{reservation_time}} - Heure de réservation
     {{guests_count}} - Nombre de personnes
     {{special_requests}} - Demandes spéciales
     {{message}} - Message complet formaté
     ```

4. **Obtenir votre clé publique** :
   - Allez dans Account > API Keys
   - Copiez votre **Public Key**

#### 3. Remplir la Configuration
Dans la section administration, configurez :

- **Email principal** : L'adresse où recevoir les réservations (ex: `reservation@kayniam.sn`)
- **Email de secours** : Adresse de backup si l'email principal échoue
- **Numéro WhatsApp** : Numéro WhatsApp du restaurant (ex: `+221785561345`)
- **Clé EmailJS** : Votre clé publique EmailJS (si vous utilisez EmailJS)

### 📨 Comment ça Marche

#### 1. Soumission de Réservation
Quand un client soumet le formulaire de réservation :

1. **Validation** des données (téléphone sénégalais, date valide, heures d'ouverture)
2. **Formatage** du message professionnel
3. **Envoi simultané** par Email et WhatsApp

#### 2. Message Envoyé au Restaurant
Le message contient :

```
🍽️ KAY NIAM - NOUVELLE RÉSERVATION 🍽️

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 INFORMATIONS CLIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Nom: [Nom du client]
📞 Téléphone: [Téléphone]
📧 Email: [Email]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 DÉTAILS DE LA RÉSERVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📆 Date: [Date formatée]
⏰ Heure: [Heure]
👥 Nombre de personnes: [Nombre]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📝 DEMANDES SPÉCIALES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Demandes spéciales]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔔 ACTION REQUISE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Confirmer la disponibilité
📞 Appeler le client pour confirmation
📝 Mettre à jour le calendrier des réservations
```

#### 3. Méthodes d'Envoi

**Avec EmailJS configuré** :
- ✅ Email automatique et instantané
- ✅ WhatsApp automatique dans un nouvel onglet
- ✅ Sauvegarde locale des réservations

**Sans EmailJS (Fallback)** :
- ⚠️ Ouvre le client email par défaut (mailto)
- ✅ WhatsApp automatique dans un nouvel onglet
- ✅ Sauvegarde locale des réservations

### 📱 Format WhatsApp

Le message WhatsApp est formaté pour une lecture rapide sur mobile :

```
🍽️ *KAY NIAM - NOUVELLE RÉSERVATION*

👤 *Client:* [Nom]
📞 *Téléphone:* [Téléphone]
📧 *Email:* [Email]

📅 *Date:* [Date]
⏰ *Heure:* [Heure]
👥 *Personnes:* [Nombre]

📝 *Demandes:* [Demandes]

🔔 *Action:* Confirmer rapidement!
```

### 🔍 Validation Automatique

Le système valide automatiquement :

- **Téléphone** : Format sénégalais (`+221` ou `0` suivi de 9 chiffres commençant par 2-7)
- **Date** : Ne peut pas être dans le passé
- **Heure** : Entre 11h30 et 23h30 (heures d'ouverture)
- **Champs obligatoires** : Nom, téléphone, date, heure, nombre de personnes

### 💾 Sauvegarde Locale

Toutes les réservations sont sauvegardées dans le navigateur (localStorage) :
- **Historique complet** des réservations
- **Export possible** des données
- **Backup automatique**

### 🚀 Fonctionnalités Avancées

1. **Notifications temps réel** : Succès/erreur avec animations
2. **Responsive design** : Fonctionne sur tous les appareils
3. **Accessibilité** : Compatible lecteurs d'écran
4. **Performance** : Optimisé pour rapidité
5. **Sécurité** : Validation côté client

### 🛠️ Personnalisation

Pour personnaliser les messages :

1. Modifiez la fonction `formatReservationMessage()` dans `script.js`
2. Adaptez les variables EmailJS dans votre template
3. Personnalisez les couleurs et styles dans `style.css`

### 📞 Support Technique

Pour toute question sur la configuration :

1. **Vérifiez la console** du navigateur (F12) pour les erreurs
2. **Testez avec EmailJS** d'abord, puis avec le fallback
3. **Configurez WhatsApp Business** pour une meilleure expérience

### 🎯 Avantages

- ✅ **Réception instantanée** des réservations
- ✅ **Double notification** (Email + WhatsApp)
- ✅ **Format professionnel** des messages
- ✅ **Validation automatique** des données
- ✅ **Historique complet** des réservations
- ✅ **Configuration simple** et rapide
- ✅ **Fallback robuste** si EmailJS échoue
- ✅ **Interface admin** cachée et sécurisée

---

**🍽️ Kay Niam - Votre système de réservation moderne et efficace!**
