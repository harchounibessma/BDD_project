(function() {
    // Configuration des redirections - MODIFIEZ ICI LES PAGES DE DESTINATION
    // Chaque profil redirige vers une page différente
    const REDIRECTION_MAP = {
        etudiant: "page_etudiant.html",      // À remplacer par la vraie page étudiant
        controleur: "page_controleur.html",   // À remplacer par la vraie page contrôleur
        admin: "page_admin.html"              // À remplacer par la vraie page admin
    };

    // Fonction pour effectuer la redirection avec animation
    function triggerRedirect(role, element = null) {
        if (!role) return;
        
        // Ajouter un effet de clic / ripple sur la carte ou le bouton
        if (element) {
            element.classList.add('click-ripple');
            setTimeout(() => {
                if (element && element.classList) {
                    element.classList.remove('click-ripple');
                }
            }, 350);
        } else {
            // Si aucun élément spécifié, chercher la carte associée
            const card = document.querySelector(`.profile-card[data-role="${role}"]`);
            if (card) {
                card.classList.add('click-ripple');
                setTimeout(() => card.classList.remove('click-ripple'), 350);
            }
        }
        
        // Obtenir l'URL de redirection
        let redirectUrl = REDIRECTION_MAP[role];
        
        // Vérifier si l'URL est définie
        if (!redirectUrl) {
            console.warn(`Aucune page définie pour le rôle : ${role}`);
            // Message d'alerte temporaire (à supprimer quand les pages sont prêtes)
            const message = `Redirection vers la page ${role} (à configurer plus tard).\n\nModifiez l'objet REDIRECTION_MAP dans script.js pour définir les pages de destination.`;
            alert(message);
            return;
        }
        
        // Petit délai pour voir l'animation avant la navigation (meilleure expérience)
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 200);
    }

    // Récupérer tous les boutons "SE CONNECTER"
    const connectButtons = document.querySelectorAll('.btn-connect');
    
    // Récupérer les cartes entières (pour clic sur la carte entière)
    const profileCards = document.querySelectorAll('.profile-card');

    // Gestionnaire d'événements pour les boutons
    connectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();  // Empêche le double déclenchement si la carte aussi écoute
            const role = btn.getAttribute('data-role');
            if (role) {
                triggerRedirect(role, btn);
            } else {
                // Fallback: essayer de trouver le rôle depuis la carte parent
                const parentCard = btn.closest('.profile-card');
                if (parentCard) {
                    const parentRole = parentCard.getAttribute('data-role');
                    if (parentRole) triggerRedirect(parentRole, btn);
                }
            }
        });
    });

    // Gestionnaire d'événements pour cliquer sur la carte entière
    profileCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Si l'élément cliqué est un bouton ou à l'intérieur d'un bouton, on ne fait rien (déjà traité)
            if (e.target.closest('.btn-connect')) return;
            const role = card.getAttribute('data-role');
            if (role) {
                triggerRedirect(role, card);
            }
        });
    });

    // Message dans la console pour rappeler la configuration
    console.log("Portail USTHB chargé avec succès !");
    console.log("Pour modifier les pages de destination, éditez l'objet REDIRECTION_MAP dans le fichier script.js");
    
    // Informations supplémentaires sur les pages actuelles
    console.log("Pages de destination actuelles :", {
        Étudiant: REDIRECTION_MAP.etudiant,
        Contrôleur: REDIRECTION_MAP.controleur,
        Administrateur: REDIRECTION_MAP.admin
    });
})();












































(function() {
    // Configuration des redirections - Version avec page de connexion
    const REDIRECTION_MAP = {
        etudiant: "connexion.html",     // Redirige vers la page de connexion
        controleur: "connexion.html",   // Redirige aussi vers la page de connexion
        admin: "connexion.html"         // Redirige aussi vers la page de connexion
    };

    // Le reste du code reste identique...
    function triggerRedirect(role, element = null) {
        if (!role) return;
        
        if (element) {
            element.classList.add('click-ripple');
            setTimeout(() => {
                if (element && element.classList) {
                    element.classList.remove('click-ripple');
                }
            }, 350);
        } else {
            const card = document.querySelector(`.profile-card[data-role="${role}"]`);
            if (card) {
                card.classList.add('click-ripple');
                setTimeout(() => card.classList.remove('click-ripple'), 350);
            }
        }
        
        let redirectUrl = REDIRECTION_MAP[role];
        
        if (!redirectUrl) {
            alert(`Redirection vers la page ${role} (à configurer).`);
            return;
        }
        
        // Ajout d'un paramètre pour savoir quel profil essaie de se connecter
        const urlWithParam = `${redirectUrl}?role=${role}`;
        
        setTimeout(() => {
            window.location.href = urlWithParam;
        }, 200);
    }

    // Le reste du code (gestionnaires d'événements) reste identique...
    const connectButtons = document.querySelectorAll('.btn-connect');
    const profileCards = document.querySelectorAll('.profile-card');

    connectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const role = btn.getAttribute('data-role');
            if (role) {
                triggerRedirect(role, btn);
            } else {
                const parentCard = btn.closest('.profile-card');
                if (parentCard) {
                    const parentRole = parentCard.getAttribute('data-role');
                    if (parentRole) triggerRedirect(parentRole, btn);
                }
            }
        });
    });

    profileCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-connect')) return;
            const role = card.getAttribute('data-role');
            if (role) {
                triggerRedirect(role, card);
            }
        });
    });

    console.log("Portail USTHB chargé - Redirection vers page de connexion");
})();