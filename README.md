# Phil-Zen — site web

Site vitrine statique (HTML, CSS, JavaScript), sans CMS ni base de données.
Phil-Zen by Zen-Connect SRL — Reiki Usui, livres et boutique AGS.

## Structure

```
index.html              Accueil
reiki.html              Le Reiki, mon parcours
soins-reiki.html        Soins Reiki
initiations-reiki.html  Initiations au Reiki
reiki-animaux.html      Reiki pour les animaux
reiki-nature.html       Reiki pour la nature
livres.html             Mes livres (Amazon / commande en direct)
boutique-ags.html       Lien vers la boutique AGS
contact.html            Contact
mentions-legales.html   Mentions légales et vie privée
404.html                Page introuvable
assets/css/style.css    Styles (palette et polices du logo)
assets/js/main.js       Menu mobile et sous-menu
assets/fonts/           Polices auto-hébergées (licence SIL OFL)
assets/img/             Logos, favicon, image de partage
favicon.ico             Icône des onglets (Chrome…)
manifest.webmanifest    Installation sur Android (PWA)
sw.js                   Service worker (installation + hors ligne)
.htaccess               HTTPS, cache, compression, page 404 (Apache / OVH)
robots.txt, sitemap.xml Référencement
```

## Mise en ligne (OVH)

Copier tout le contenu du dossier (y compris `.htaccess`) dans le dossier `www/`
de l'hébergement OVH, par FTP (FileZilla) ou via le gestionnaire de fichiers OVH.
Vérifier que le certificat SSL est actif dans l'espace client OVH.

## Application Android

Le site est installable sur Android (Chrome : menu ⋮ > « Ajouter à l'écran d'accueil »)
une fois en ligne en HTTPS. **À chaque mise en ligne, augmenter `VERSION` dans `sw.js`**
pour que les visiteurs reçoivent la nouvelle version.

## Modifier un texte

Ouvrir la page concernée et modifier le texte entre les balises.
Les menus et le pied de page sont répétés dans chaque page : une modification
de menu doit être reportée dans toutes les pages.

## Charte

- Ardoise `#4A6670`, galets `#7F9AA2` / `#B9C8C9`, sauge `#8FA98B`, crème `#F3ECE1`, taupe `#8A7A63`
- Titres : Cormorant Garamond — Textes : Quicksand
