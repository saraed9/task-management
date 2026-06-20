<template>
    
        <div class="top-banner" :class="{ 'dark-banner' : estThemeSombre}">
            <h1>TASK MANAGEMENT</h1>
        </div>
        <div class="page-container" :class="{ 'light-theme': !estThemeSombre}">
        <div class="content-container">
          <div class="board-header">
            <h2 class="main-title">Gestion des taches</h2>
            <div class="header-actions">
              <div class="search-container">

               <input
                  v-model="texteRecherche"
                  type="text"
                  placeholder="Rechercher une tache..."
                  class="search-input"
                />
            </div>
            <div class="filtres-priorite">
                <button
                v-for="p in ['Faible', 'Moyenne','Haute']"
                :key="p"
                class="filtre-btn"
                :class="{actif: filtresPriorite.includes(p), ['filtre-' + p.toLowerCase()]: true}"
                @click="filtresPriorite.includes(p) ? filtresPriorite.splice(filtresPriorite.indexOf(p),1) : filtresPriorite.push(p)"
                >{{ p }}</button>
            </div>
            <button @click="basculerTheme" class="theme-toggle-btn">
                {{ estThemeSombre ? '☀️ ' : '🌙 ' }}
            </button>
           </div>
           </div>
           <div class="stats-bar">
            <div class="stat-item" v-for="col in colonnes" :key="col">
                <span class="stat-count">{{ filtrerTachesParColonne (col).length }}</span>
                <span class="stat-label">{{ col }}</span>
            </div>
            <div class="stat-item stat-percent">
                <span class="stat-count">
                    {{ taches.length ? Math.round(filtrerTachesParColonne('Terminee').length / taches.length * 100) : 0}}%
                </span>
                <span class="stat-label">Completees</span>
            </div>
           </div>
    <div class="board">
       <Column
         v-for="colonne in colonnes"
         :key="colonne"
         :nom="colonne"
         :tachesFiltrees="filtrerTachesParColonne(colonne)"
         @demande-ajout="ouvrirFormulaire"
         @deplacer-tache="changerStatutTache"
         @supprimer-tache="supprimerUneTache"
         @modifier-tache="ouvrirFormulaireModification"
       />
       </div>
       <div class="quote">
        <p class="quote-text">Don't stop when you're tired, stop when you're done.</p>
       </div>
        </div>
       <Modal :visible="afficherFormulaire" @click.self="afficherFormulaire=false">
        <Form 
        :tacheInitiale="tacheEnEdition"
        @enregistrer="sauvegarderNouvelleTache"
        @annuler="afficherFormulaire=false"
        />
       </Modal>
    </div>
</template> 

<script setup>
    import {ref, watch, onMounted, computed} from 'vue' //Consigne du TP: Composition API,sauvgarde automatique, chargement des taches au demarrage de l'app, envoyer les bonnes taches 
    import Column from './Column.vue'
    import Form from './Form.vue'
    import Modal from './Modal.vue'

    const colonnes = ref(['A faire','En cours','En validation','Terminee'])
    const taches=ref([])
    const afficherFormulaire=ref(false)
    const colonneCible=ref('')
    const tacheEnEdition=ref(null) // pour le stockage de la tache qu'on modifie
    //pour la barre de recherche:
    const texteRecherche=ref('')
    const filtresPriorite=ref([])

    const filtrerTachesParColonne= computed(()=>(nomColonne)=>{
        return taches.value.filter(tache=>{
            const correspondAuStatut=tache.statut === nomColonne
            //pour ignorer l'espace: 
            const rechercheNettoyee=texteRecherche.value.trim().toLowerCase()
            const correspondAlaRecherche= tache.titre.toLowerCase().includes(rechercheNettoyee)
            const correspondAPriorite=filtresPriorite.value.length === 0 || filtresPriorite.value.includes(tache.priorite)
            return correspondAuStatut && correspondAlaRecherche && correspondAPriorite
        })
    })
    //Pour retourner seulement les taches qui correspond au nom de la colonne en parametre 
    
    //declancheur quand une carte a ete deposee
    const changerStatutTache=(donnees)=>{
        const {titre,nouvelleColonne}=donnees
        //la recherche de la tache
        const tacheTrouvee=taches.value.find(t=>t.titre===titre)
        if(tacheTrouvee){
            //changement du statut:
            tacheTrouvee.statut=nouvelleColonne
        }
    }
    //fct pour supprimer:
    const supprimerUneTache=(titreASupprimer)=>{
        taches.value=taches.value.filter(tache=>tache.titre !== titreASupprimer)
    }
    //Pour le theme 
        const estThemeSombre=ref(true)
        //la fct perrmettant le basculement du theme 
        const basculerTheme=()=>{
         estThemeSombre.value=!estThemeSombre.value
         localStorage.setItem('theme-sombre', estThemeSombre.value ? 'true' : 'false')
         document.body.classList.toggle('light-theme-body', !estThemeSombre.value)
    }
    //Au chargement de la page on recupere les donnees
    onMounted(()=>{
        //recuperer le theme 
        const themeSauvegarde=localStorage.getItem('theme-sombre')

        if(themeSauvegarde!=null){
            estThemeSombre.value=themeSauvegarde=='true'
        }else{
            estThemeSombre.value=true // par default
        }
        document.body.classList.toggle('light-theme-body', !estThemeSombre.value)
       const donneesSauvegardees=localStorage.getItem('toDo-taches')
       /*Apres la premiere execution sans la verification des donnees qu'ils ne sont pas vide la js plante.
       Ceci revient au fait que comme l'app demare pour la premiere fois, le localstorage est vide(null) donc quand
       l'app essaie de faire un JSON.parse(null), js plante et bloque l'affichage de la page.
       */
       if(donneesSauvegardees && donneesSauvegardees !=="undefined"){
        //transfornmation du chaine cara JSON en tab js
        taches.value=JSON.parse(donneesSauvegardees)
       }else{
        taches.value=[]
       }

})
//lors du clic on stocke la colone et en ouvre le formulaire
    const ouvrirFormulaire=(nomColonne)=>{
        colonneCible.value=nomColonne
        tacheEnEdition.value=null
        afficherFormulaire.value=true
    }
//quand cest valide on recupere les donnees+creation de la tache
const sauvegarderNouvelleTache=(donneesFormulaire)=>{
    if(tacheEnEdition.value){
        //Modifs
        const index=taches.value.findLastIndex(t=> t.titre === tacheEnEdition.value.titre)
        if (index !== -1){
            taches.value[index]={
                ...taches.value[index],
                titre:donneesFormulaire.titre,
                description:donneesFormulaire.description,
                priorite:donneesFormulaire.priorite,
                tags:donneesFormulaire.tags
            }
        }
        tacheEnEdition.value=null
    }else{
        //Ajout
     taches.value.push({
        titre:donneesFormulaire.titre,
        description:donneesFormulaire.description,
        priorite:donneesFormulaire.priorite,
        tags:donneesFormulaire.tags,
        statut:colonneCible.value
     })
    }
    afficherFormulaire.value=false
}
    watch(taches, (nouvellesTaches)=>{
        localStorage.setItem('toDo-taches', JSON.stringify(nouvellesTaches))
    },{deep:true})
const ouvrirFormulaireModification=(titreTache)=>{
    const tache=taches.value.find(t=> t.titre === titreTache)
    if(tache){
        tacheEnEdition.value={...tache} // copie de la tache
        afficherFormulaire.value=true
    }
}
</script>
<style scoped>
:global(body) {
    background-color: #1a1a1a;
    transition: background-color 0.3s ease;
}
:global(.light-theme-body) {
    background-color: #f4f1ec;
}
.top-banner {
    width: 100%;
    padding: 40px 0;
    text-align: center;
    background: #f4f1ec;
    color: #181818;
    box-sizing: border-box;
    border-bottom: 1px solid #ddd;
}

.top-banner h1 {
    font-family: 'Arial Black', sans-serif;
    font-size: 3rem;
    letter-spacing: 3px;
    margin: 0;
    color: #2c2a29;
}


.page-container {
    background-color: #1a1a1a;
    color: #ffffff;
    min-height: calc(100vh - 140px);
    width: 100%;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}


.content-container {
    padding: 40px; 
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
}

.board-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.main-title {
    font-size: 2.2rem;
    font-weight: bold;
    margin: 0;
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.search-input {
    width: 250px;
    padding: 10px 14px;
    font-size: 1rem;
    background-color: #242424; 
    border: 1px solid rgba(255, 255, 255, 0.1); 
    border-radius: 8px;
    color: #ffffff; 
    outline: none;
}

.theme-toggle-btn {
    background-color: #242424;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #ffffff;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.board {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
}

.page-container.light-theme {
    background-color: #f4f1ec !important;
    color: #2c2a29 !important;
    border: none !important;
    border-radius: 0 !important;
    outline: none !important;
}
.page-container.light-theme .main-title {
    color: #2c2a29 !important;
}

.page-container.light-theme .search-input {
    background-color: #ffffff;
    border-color: rgba(0, 0, 0, 0.1);
    color: #2c2a29;
}
.page-container.light-theme .main-title{
    color:#2c2a29 !important;
}
.page-container.light-theme .theme-toggle-btn {
    background-color: #ffffff;
    border-color: rgba(0, 0, 0, 0.1);
    color: #2c2a29;
}
:global(.light-theme) .status-badge.a-faire{
    background:#8d8d8d;
}

:global(.light-theme) .status-badge.en-cours{
    background:#c7ab2c;
}

:global(.light-theme) .status-badge.en-validation{
    background:#d46d26;
}

:global(.light-theme) .status-badge.terminee{
    background:#4ea86b;
}
.quote {
    width: 100%;
    text-align: center;
    padding: 35px 0 10px 0;
    margin: 0;
    box-sizing: border-box;
}
.top-banner.dark-banner {
    background: #121213;
    color: #ffffff;
    border-bottom: 1px solid #333;
}
.top-banner.dark-banner h1 {
    color: #ffffff;
}
.page-container.light-theme .board {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
}
.page-container.light-theme .content-container {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
}
* {
    outline: none !important;
}
.quote-text {
    font-family: 'Times New Roman', Times, serif;
    font-style: italic; 
    font-size: 1.25rem;
    font-weight: 300;
    letter-spacing: 0.5px;
    margin: 0;
    transition: color 0.3s ease;
}
.stats-bar {
    display: flex;
    gap: 24px;
    margin-bottom: 24px;
    padding: 16px 20px;
    background: rgba(255,255,255,0.05);
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
}
.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
}
.stat-count {
    font-size: 1.5rem;
    font-weight: 700;
}
.stat-label {
    font-size: 0.75rem;
    color: #9a9a9f;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}
.stat-percent .stat-count {
    color: #27ae60;
}
.page-container.light-theme .stats-bar {
    background: rgba(0,0,0,0.04);
    border-color: rgba(0,0,0,0.08);
}
.page-container.light-theme .stat-label {
    color: #7a736c;
}
.filtres-priorite {
    display: flex;
    gap: 6px;
}
.filtre-btn {
    padding: 6px 12px;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.15);
    background: transparent;
    color: #9a9a9f;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.2s;
}
.filtre-btn.filtre-faible.actif { background: #2ecc71; color: #fff; border-color: #2ecc71; }
.filtre-btn.filtre-moyenne.actif { background: #ffaa00; color: #fff; border-color: #ffaa00; }
.filtre-btn.filtre-haute.actif { background: #ff4d4d; color: #fff; border-color: #ff4d4d; }
.page-container.light-theme .filtre-btn {
    border-color: rgba(0,0,0,0.15);
    color: #5a554f;
}
@media (max-width: 768px) {
    .board {
        grid-template-columns: 1fr;
    }
    .board-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }
    .header-actions {
        width: 100%;
        flex-wrap: wrap;
    }
    .search-input {
        width: 100%;
    }
    .filtres-priorite {
        flex-wrap: wrap;
    }
    .stats-bar {
        flex-wrap: wrap;
        gap: 16px;
    }
    .content-container {
        padding: 20px 16px;
    }
    .main-title {
        font-size: 1.6rem;
    }
}
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}
</style>