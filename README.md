# Task Management — TP Vue.js

## Thème choisi : Gestionnaire de tâches (style Trello)

### Pourquoi ce thème ?

Je suis quelqu'un qui procrastine beaucoup. Paradoxalement, les outils de gestion de tâches censés m'aider finissent souvent par me décourager : trop de boutons, trop de colonnes, trop de notifications. Trello par exemple est puissant mais visuellement chargé. Le thème RPG aurait demandé beaucoup de travail sur le design "fantasy" pour être cohérent, ce qui m'aurait éloigné de l'essentiel : la logique Vue.js.

J'ai donc choisi de construire l'outil que j'aurais voulu utiliser moi-même : un tableau **minimaliste**, avec un **thème sombre par défaut** qui repose les yeux, des colonnes claires, et une navigation intuitive. Pas de surcharge visuelle, juste ce qu'il faut pour suivre l'avancement d'une tâche du début à la fin.


## Architecture du projet

```
src/
├── App.vue              
└── components/
    ├── Board.vue       
    ├── Column.vue   
    ├── Card.vue    
    ├── Form.vue
    └── Modal.vue
```

---

## Logique du code 

### L'état global dans Board.vue

Tout l'état de l'application vit dans `Board.vue` : la liste des tâches, les colonnes, le thème, la recherche, les filtres. C'est le composant "cerveau". Les autres composants ne font que recevoir des données via `props` et remonter des événements via `emit`.

### La communication entre composants

Le flux de données suit toujours la même direction :

```
Board → Column → Card    (props : données qui descendent)
Card → Column → Board    (emit : événements qui remontent)
```

Par exemple pour supprimer une tâche : `Card` émet `supprimerTache` → `Column` le reçoit et le retransmet → `Board` filtre le tableau `taches`. 

### Le filtrage avec computed

`filtrerTachesParColonne` est un `computed` qui retourne une fonction. Cela permet de combiner trois critères en même temps : le statut de la colonne, le texte de recherche, et le filtre de priorité. Le `computed` se recalcule automatiquement quand une de ces valeurs change, sans qu'on ait besoin de l'appeler manuellement.

### La persistance avec watch

Un `watch` surveille en permanence le tableau `taches`. Dès qu'une tâche est ajoutée, modifiée, supprimée ou déplacée, les données sont automatiquement converties en JSON et sauvegardées dans le `localStorage`. Au chargement de la page (`onMounted`), on vérifie si des données existent avant de faire le `JSON.parse` pour éviter que l'app plante sur un `localStorage` vide.

### Le drag & drop natif

Le drag & drop est implémenté sans librairie externe, avec l'API HTML5 native. Dans `Card.vue`, `dragstart` stocke le titre de la carte dans le `dataTransfer`. Dans `Column.vue`, `drop` récupère ce titre et émet un événement vers `Board` pour changer le statut de la tâche.

### Le Modal avec slot

`Modal.vue` est un composant générique qui ne sait pas ce qu'il contient — il expose juste un `<slot>`. C'est `Board.vue` qui décide d'y injecter le `Form.vue`. Cela permet de réutiliser `Modal` pour n'importe quel contenu futur. `Teleport` est utilisé pour monter le modal directement sur le `body`, évitant les problèmes de z-index.

### La modification de tâche

Quand on clique sur une carte, `Board` reçoit le titre de la tâche, retrouve l'objet complet dans le tableau, en fait une copie (avec le spread `...tache`) et l'envoie au formulaire via la prop `tacheInitiale`. Le formulaire détecte si cette prop est remplie pour afficher "Modifier" au lieu de "Nouvelle tâche". À l'enregistrement, `Board` retrouve la tâche par son index et remplace ses données.

---

## Fonctionnalités implémentées

### Obligatoires

| Fonctionnalité | Détail |
|---|---|
| Tableau 4 colonnes | À faire, En cours, En validation, Terminée |
| Cartes dynamiques | Générées avec `v-for` depuis le tableau `taches` |
| Ajout de tâches | Formulaire modal ouvert depuis n'importe quelle colonne |
| Modification de tâches | Clic sur une carte ouvre le formulaire pré-rempli |
| Suppression | Bouton × sur chaque carte (masqué si statut = Terminée) |
| v-model | Sur tous les champs du formulaire (titre, description, priorité, tags) |
| Validation | Titre obligatoire, alerte si vide |
| props & emit | Communication structurée Board ↔ Column ↔ Card |
| v-if couleur priorité | Bordure gauche rouge/orange/vert selon la priorité |
| v-if badge terminée | Badge "🎉 Tache terminee !" affiché dans la colonne Terminée |
| v-if bouton supprimer | Masqué si la carte est dans la colonne Terminée |
| computed | `filtrerTachesParColonne` combine statut + recherche + priorité |
| watch | Sauvegarde automatique dans localStorage à chaque changement |
| localStorage | Persistance des tâches et du thème entre les sessions |
| Slots | `Modal.vue` utilise `<slot>` pour encapsuler `Form.vue` |
| Architecture | 5 composants séparés, logique centralisée dans Board |

