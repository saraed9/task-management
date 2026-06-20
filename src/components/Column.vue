<script setup>
import Card from './Card.vue' 

const props=defineProps({
    nom:{
        type: String,
        required: true
    },
    tachesFiltrees:{
        type: Array,
        required: true
    }
})
const emit=defineEmits(['demandeAjout','deplacerTache','supprimerTache','modifierTache'])
//fct drop:
const auLacherDuDrag=(evenement)=>{
    //recuperation des titres:
    const titreTache=evenement.dataTransfer.getData('text/plain')
    emit('deplacerTache',{
        titre:titreTache,
        nouvelleColonne:props.nom
    })
}
</script>

<template>
    <div 
    class="column"
    :class="nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ /g, '-')"
    @dragover.prevent
    @drop="auLacherDuDrag"
    >
        <div class="status-badge" :class="nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-')">
            <span class="status-text">{{ nom }}</span>
        </div>
        <TransitionGroup name="card" tag="div" class="cards-container">
            <Card
             v-for="tache in tachesFiltrees"
             :key="tache.titre"
             :titre="tache.titre"
             :description="tache.description"
             :priorite="tache.priorite"
             :statut="tache.statut"
             :tags="tache.tags"
             @supprimer-tache="(titre)=>emit('supprimerTache',titre)"
             @modifier-tache="(titre)=>emit('modifierTache',titre)"
            />
        </TransitionGroup>
        <div class="create-item-btn" @click="emit('demandeAjout',nom)">
            <span>+ Ajouter une tache </span>
        </div>
    </div>
</template>
<style scoped>
.column {
    color: inherit; 
    background-color: rgba(120, 120, 120, 0.1); 
    border-radius: 8px;
    padding: 12px;
    min-height: 400px;
    height: fit-content;
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: all 0.3s ease;
}


.column.a-faire {
    background-color: rgba(95, 91, 95, 0.2); 
    border-top: 3px solid #3a3a3a;
}
.column.en-cours {
    background-color: rgba(191, 161, 19, 0.12); 
    border-top: 3px solid #bfa113; 
}
.column.en-validation {
    background-color: rgba(211, 84, 0, 0.1); 
    border-top: 3px solid #d35400;
}
.column.terminee {
    background-color: rgba(39, 174, 96, 0.1); 
    border-top: 3px solid #27ae60;
}


.create-item-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 0;
    border: 1px dashed rgba(0,0,0,0.15);
    color: #7a736c;
    cursor: pointer;
    margin: 16px;
    border-radius: 6px;
    font-weight: 600;
    font-size: 0.95rem;
    transition: all 0.2s ease-in-out;
}
:global(.light-theme) .create-item-btn {
    color: #7a736c;
    border-color: rgba(0,0,0,0.15);
}


.create-item-btn:hover {
    background-color: rgba(255, 255, 255, 0.1);
    border-style: solid;
}


.status-badge {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    background-color: #3e3e3a;
    padding: 4px 14px;
    border-radius: 6px;
    margin-bottom: 16px;
    width: max-content;
}

.status-badge.a-faire { background-color: #3a3a3a; }
.status-badge.en-cours { background-color: #bfa113; }
.status-badge.en-validation { background-color: #d35400; }
.status-badge.terminee { background-color: #27ae60; }
:global(.light-theme) .column.a-faire{
    background-color:#ece8e8;
    border-top:3px solid #8d8d8d;
}

:global(.light-theme) .column.en-cours{
    background-color:#f4efd8;
    border-top:3px solid #c7ab2c;
}

:global(.light-theme) .column.en-validation{
    background-color:#f4e3d7;
    border-top:3px solid #d46d26;
}

:global(.light-theme) .column.terminee{
    background-color:#e0f0e5;
    border-top:3px solid #4ea86b;
}

.status-text {
    color: #ffffff;
    font-size: 0.85em;
    font-weight: 600;
}

.cards-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 250px; 
}
.card-enter-active, .card-leave-active {
    transition: all 0.3s ease;
}
.card-enter-from {
    opacity: 0;
    transform: translateY(-12px);
}
.card-leave-to {
    opacity: 0;
    transform: translateX(20px);
}
.card-move {
    transition: transform 0.3s ease;
}
</style>