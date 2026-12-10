# Intimity

Appli web installable (iPhone et Android) : suivi du cycle et de la pilule, séances de rééducation guidées, prévisions personnalisées, partage facultatif avec un proche.

## Confidentialité

- Tout ce qui est noté reste dans le téléphone, dans le stockage de l'appli. Rien n'est envoyé ailleurs.
- Ce dépôt ne contient que le code, aucune donnée.
- Seul ce que la personne coche dans Réglages › Partager (pilule prise, date des prochaines règles) est envoyé dans la base Firebase, sous un identifiant aléatoire connu seulement des deux téléphones.

## Mise en ligne (GitHub Pages)

1. Dépose tous les fichiers de ce dossier à la racine du dépôt.
2. Settings › Pages › Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
3. Ouvre l'adresse indiquée dans Safari › Partager › **Sur l'écran d'accueil**.

## Partage (Firebase, même projet que Dressage)

1. Firestore › Règles : coller `firestore.rules` (il garde les règles de Dressage), puis Publier.
2. Sur le téléphone du compagnon : Réglages › Je suis le compagnon › coller le `firebaseConfig` › Créer le code.
3. Envoyer le code : elle le colle dans Réglages › Partager avec mon compagnon, puis coche ce qu'elle veut montrer.

## Rappel de pilule

Alarme quotidienne dans Horloge, automatisation Raccourcis « Heure de la journée » › « Afficher une notification », ou bouton « Ajouter au calendrier » (sans les jours de pause).
