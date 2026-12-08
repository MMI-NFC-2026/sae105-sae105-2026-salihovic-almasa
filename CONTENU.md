# Haute Tension — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `concerts.html` | La programmation |
| Fiche 1 | `les-abeilles-electriques.html` | — |
| Fiche 2 | `nila.html` | — |
| Présentation | `la-salle.html` | La salle |
| Contact | `contact.html` | Contact |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Haute Tension (son pictogramme est dans la page Composants de ta maquette)
- Navigation : La programmation · La salle · Contact · Mentions légales

**Pied de page**
- Haute Tension
- Salle de musiques actuelles
- 3 rue de la Centrale, 25700 Valentigney
- billetterie du mardi au vendredi, 14 h – 18 h · les soirs de concert dès l’ouverture des portes
- Courriel : billetterie@haute-tension.fr
- Téléphone : 03 53 01 00 55
- Liens : La programmation · La salle · Contact · Mentions légales
- © 2027 Haute Tension — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : Salle de musiques actuelles
- Titre : Du son, de la sueur, et la scène à deux mètres.
- Chapô : Dans une ancienne centrale électrique, une salle de 400 places qui accueille chaque saison 60 concerts, des groupes de la région aux tournées européennes.
- Bouton : Voir la programmation
- Photo : `medias/accroche.jpg` — une foule devant une scène éclairée, mains levées.

**La liste**
- Titre : Les prochains concerts
- Intro : Billets en vente à la billetterie, et sur place les soirs de concert dans la limite des places disponibles.
- Trois cartes :
  - **Les Abeilles Électriques**
    - Étiquette : Rock
    - Ligne 1 : Ven. 15 janv. · 20 h 30
    - Ligne 2 : Grande salle · 18 €
    - Photo : `medias/item-1-les-abeilles-electriques.jpg` — une guitariste sur scène, lumières chaudes
  - **Nila**
    - Étiquette : Électro
    - Ligne 1 : Sam. 16 janv. · 22 h
    - Ligne 2 : Grande salle · 15 €
    - Photo : `medias/item-2-nila.jpg` — des machines et des synthétiseurs éclairés
  - **Kassim et la Fanfare du Nord**
    - Étiquette : Jazz
    - Ligne 1 : Jeu. 21 janv. · 20 h
    - Ligne 2 : Club · 12 €
    - Photo : `medias/item-3-kassim-et-la-fanfare-du-nord.jpg` — des cuivres sur scène
- Bouton : Toute la programmation

**Un soir de concert**
1. **Vous prenez votre billet** — À la billetterie, ou sur place le soir même s’il reste des places.
2. **Vous arrivez à l’ouverture** — Les portes ouvrent une heure avant. Le bar et le vestiaire aussi.
3. **Vous protégez vos oreilles** — Des bouchons vous attendent à l’entrée, gratuitement. Vos oreilles vous remercieront.

**Témoignage**
- Citation : « J’ai joué ici pour la première fois au tremplin, à dix-sept ans. Cinq ans plus tard, je reviens en tête d’affiche. »
- Auteur : Nila, artiste électro

**Appel final**
- Titre : Devenir bénévole
- Texte : Accueil, bar, loges, affichage : 80 bénévoles font vivre la salle. En échange, vous assistez aux concerts, et vous découvrez l’envers du décor.
- Bouton : Rejoindre les bénévoles

## La programmation — `concerts.html`

- Fil d’Ariane : Accueil  /  La programmation
- Titre : La programmation
- Intro : Grande salle : 400 places debout. Club : 120 places, en partie assises. Tarif réduit pour les moins de 25 ans, les demandeurs d’emploi et les adhérents.

**Les filtres** — légende : Filtrer la programmation
- Style ▾ : Tous · Rock · Électro · Rap · Chanson · Jazz
- Mois ▾ : Janvier 2027 · Février 2027
- Bouton : Filtrer

- Compteur : 6 concerts en janvier et février

**Les 6 cartes** (la maquette n’en montre que trois)
- **Les Abeilles Électriques**
  - Étiquette : Rock
  - Ligne 1 : Ven. 15 janv. · 20 h 30
  - Ligne 2 : Grande salle · 18 €
  - Photo : `medias/item-1-les-abeilles-electriques.jpg` — une guitariste sur scène, lumières chaudes
- **Nila**
  - Étiquette : Électro
  - Ligne 1 : Sam. 16 janv. · 22 h
  - Ligne 2 : Grande salle · 15 €
  - Photo : `medias/item-2-nila.jpg` — des machines et des synthétiseurs éclairés
- **Kassim et la Fanfare du Nord**
  - Étiquette : Jazz
  - Ligne 1 : Jeu. 21 janv. · 20 h
  - Ligne 2 : Club · 12 €
  - Photo : `medias/item-3-kassim-et-la-fanfare-du-nord.jpg` — des cuivres sur scène
- **Tremplin jeunes talents**
  - Étiquette : Tous styles
  - Ligne 1 : Sam. 23 janv. · 19 h
  - Ligne 2 : Grande salle · gratuit
  - Photo : `medias/item-4-tremplin-jeunes-talents.jpg` — un jeune groupe en répétition
- **Mira Loup**
  - Étiquette : Chanson
  - Ligne 1 : Ven. 29 janv. · 20 h 30
  - Ligne 2 : Club · 14 €
  - Photo : `medias/item-5-mira-loup.jpg` — une chanteuse au micro, lumière douce
- **Bruit Blanc**
  - Étiquette : Rap
  - Ligne 1 : Sam. 6 févr. · 21 h
  - Ligne 2 : Grande salle · 20 €
  - Photo : `medias/item-6-bruit-blanc.jpg` — un rappeur et une foule en contre-jour

## Fiche 1 — `les-abeilles-electriques.html`

- Fil d’Ariane : Accueil  /  La programmation  /  Les Abeilles Électriques
- Étiquette : Rock
- Titre : Les Abeilles Électriques
- Chapô : Quatre musiciennes de Besançon, des guitares saturées et des refrains qu’on chante dès le deuxième couplet. Leur premier album, Essaim, sort ce printemps.
- Photo : `medias/item-1-les-abeilles-electriques.jpg` — une guitariste sur scène, lumières chaudes
  - Légende : Les Abeilles Électriques en répétition, dans la salle du Club.

**Infos pratiques**
- Date : vendredi 15 janvier 2027
- Ouverture des portes : 19 h 30, concert à 20 h 30
- Style : rock
- Tarif : 18 €, réduit 14 €
- Placement : debout, grande salle
- Bouton : Réserver une place

**Ce qui vous attend**
- En première partie, Les Vipères, groupe punk de la vallée
- Un concert d’une heure et demie, rappel compris
- Le bar ouvert dès l’ouverture des portes
- Vinyles et t-shirts du groupe à la sortie

**Accessibilité**

La grande salle est accessible en fauteuil, avec une plateforme surélevée près de la régie. Signalez-vous à la billetterie : une place vous est réservée, avec votre accompagnant.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — une batterie sur scène en contre-jour
- Photo : `medias/fiche-1-galerie-2.jpg` — le public pendant un concert rock

**Un autre concert ?**
- **Nila**
  - Étiquette : Électro
  - Ligne 1 : Sam. 16 janv. · 22 h
  - Ligne 2 : Grande salle · 15 €
  - Photo : `medias/item-2-nila.jpg` — des machines et des synthétiseurs éclairés

## Fiche 2 — `nila.html`

- Fil d’Ariane : Accueil  /  La programmation  /  Nila
- Étiquette : Électro
- Titre : Nila
- Chapô : Des nappes de synthés, des voix enregistrées dans les rues de Montbéliard et un live qui ne ressemble jamais au précédent. Nila revient là où tout a commencé.
- Photo : `medias/item-2-nila.jpg` — des machines et des synthétiseurs éclairés
  - Légende : Les machines de Nila, pendant les balances.

**Infos pratiques**
- Date : samedi 16 janvier 2027
- Ouverture des portes : 21 h, concert à 22 h
- Style : électro
- Tarif : 15 €, réduit 12 €
- Placement : debout, grande salle
- Bouton : Réserver une place

**Ce qui vous attend**
- En première partie, un DJ set de Polaroïd
- Un live de deux heures, sans entracte
- Une création lumière imaginée pour la soirée
- Une navette gratuite vers la gare de Montbéliard à 1 h

**Accessibilité**

Spectacle avec lumières stroboscopiques, signalé à l’entrée. La salle est accessible en fauteuil : prévenez la billetterie.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — des lasers au-dessus d’une foule
- Photo : `medias/fiche-2-galerie-2.jpg` — des mains sur une table de mixage

**Un autre concert ?**
- **Les Abeilles Électriques**
  - Étiquette : Rock
  - Ligne 1 : Ven. 15 janv. · 20 h 30
  - Ligne 2 : Grande salle · 18 €
  - Photo : `medias/item-1-les-abeilles-electriques.jpg` — une guitariste sur scène, lumières chaudes

## La salle — `la-salle.html`

- Fil d’Ariane : Accueil  /  La salle
- Titre : La salle
- Chapô : Haute Tension est une salle de musiques actuelles associative, installée depuis 2010 dans l’ancienne centrale électrique de Valentigney : 60 concerts par an, six studios de répétition et une école de musique.
- Vidéo : Les coulisses d’un concert — 2 min, sous-titrée (à trouver sur Pexels, recherche : « concert backstage band »)

**Notre histoire**

Pendant trente ans, la centrale a fourni l’électricité des usines de la vallée. Fermée en 1992, elle a été rachetée par la commune, puis confiée à une association de musiciens qui cherchaient un lieu pour répéter.

Les premiers concerts se donnaient au milieu des turbines. Après trois ans de travaux, la salle a rouvert en 2010 avec une acoustique pensée pour les musiques amplifiées, et une vraie scène.

**Citation**
- « Ici, l’électricité a toujours fait du bruit. On a juste changé de fréquence. »
- — Sandrine Marchal, directrice

**L’équipe**
- Sandrine Marchal — Directrice
- Yanis Belkacem — Programmateur
- Claire Petitjean — Responsable de l’action culturelle

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Radio Vallée FM
- Brasserie de la Centrale
- École de musique Croche-Pied
- Lycée des Métiers du Son

## Contact — `contact.html`

- Fil d’Ariane : Accueil  /  Contact
- Titre : Contact
- Intro : Une question sur un concert, une proposition d’artiste, une envie de devenir bénévole ? Écrivez-nous. Pour les billets, passez par la billetterie.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Billetterie · Devenir bénévole · Proposer un groupe · Louer un studio · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- 3 rue de la Centrale, 25700 Valentigney
- billetterie du mardi au vendredi, 14 h – 18 h · les soirs de concert dès l’ouverture des portes
- billetterie@haute-tension.fr
- 03 53 01 00 55
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Haute Tension, loi 1901, 3 rue de la Centrale, 25700 Valentigney. Directrice de la publication : Sandrine Marchal.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à billetterie@haute-tension.fr.

**Crédits**

Site réalisé par [prénom et nom], étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
