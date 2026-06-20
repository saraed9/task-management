<script setup>
const props=defineProps({
    titre:{
        type: String,
        required:true
    },
    description:{
        type: String,
        required:true
    },
    priorite:{
        type: String,
        required:true
    },
    statut:{
        type:String,
        required:true
    },
    tags:{
        type:Array,
        default: () => []
    }
})
//supprmier
const emit= defineEmits(['supprimerTache','modifierTache'])
//fct:
const declancherSuppression=()=>{
    //transmission du titre:
    emit('supprimerTache', props.titre)
}
//fonction pour drag and drop
const auDebutDuDrag=(evenement)=>{
    //stockage du titre:
    evenement.dataTransfer.setData('text/plain',props.titre)
    //indiquer pour deplacer:
    evenement.dataTransfer.effectAllowed='move'
}

</script>

<template>
    <div
      class="card" 
      :class="[
        'carte-'+ statut.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ /g, '-'),
        priorite === 'Haute' ? 'priorite-haute' : priorite === 'Moyenne' ? 'priorite-moyenne' : 'priorite-faible'
      ]"
      draggable="true"
      @dragstart="auDebutDuDrag"
      @click="emit('modifierTache',titre)"
    >
    <div class="card-header">
            <h4>{{ titre }}</h4>
            <button
            v-if="statut !== 'Terminee'"
             class="btn-supprimer" 
             draggable="false"
             @click.stop="declancherSuppression">&times;</button>
    </div>
        <p class="description">{{ description }}</p>
        <span class="badge-priorite"> {{ priorite }}</span>
        <div v-if="statut === 'Terminee'" class="badge-termine">
            🎉 Tache terminee !
        </div>
        <div v-if="tags && tags.length" class="tags-list">
            <span v-for="tag in tags" :key="tag" class="tag-chip">#{{ tag }}</span>
        </div>
    </div>
</template>

<style scoped>
.card-header{
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:8px;
}
.btn-supprimer {
    background: none;
    border: none;
    color: #9a9a9f;
    font-size: 1.3em;
    cursor: pointer;
    padding: 0 4px;
    line-height: 1;
    transition: color 0.2s;
}
.btn-supprimer:hover {
    color: #ff4d4d;
}
.card{
    background-color: #777677;
    border-radius:8px;
    padding:10px 12px;
    margin-top:8px;
    color:aliceblue;
    display:flex;
    flex-direction:column;
    gap:6px;
    border-left:4px solid transparent;
    transition: all 0.2s ease;
}
.card.carte-a-faire{
    background-color: #5f5b5f;
}
.card.carte-en-cours {
    background-color: #4d431b;
    border: 1px solid rgba(191, 161, 19, 0.2);
}
.card.carte-en-validation {
    background-color: #4a3221; 
    border: 1px solid rgba(211, 84, 0, 0.2);
}
.card.carte-terminee {
    background-color: #263d2c; 
    border: 1px solid rgba(39, 174, 96, 0.2);
}
.card:hover {
    filter: brightness(1.15); 
}
.card:active{
    cursor:grabbing;
    opacity:0.6;
}
.card h4{
    margin:0;
    font-size:1.1em;
}
.description{
    margin:0;
    font-size:0.9em;
    color: #d1d1d1;
}
.badge-priorite{
    font-size: 0.8em;
    padding:2px 6px;
    background-color: rgba(0,0,0,0.3);
    border-radius:4px;
    align-self: flex-start;
}
/*pour chaque priorite une couleur:*/
 
.priorite-haute{
    border-left:5px solid #ff4d4d;
}
.priorite-moyenne{
    border-left:5px solid #ffaa00;
}
.priorite-faible{
    border-left: 5px solid #2ecc71;
}

:global(.light-theme) .card{
    background-color: #ffffff;
    color: #2c2a29;
    border: 1px solid rgba(0, 0, 0, 0.08);
}
:global(.light-theme) .card.carte-a-faire{
    background-color: #d6dae0;
    border-color: rgba(0, 0, 0, 0.08);
}
:global(.light-theme) .card.carte-en-cours{
    background-color: #f3e7a3;
    border: 1px solid rgba(221, 176, 65, 0.4);
}
:global(.light-theme) .card.carte-en-validation{
    background-color: #f5d2ab;
    border: 1px solid rgba(226, 135, 67, 0.4);
}
:global(.light-theme) .card.carte-terminee{
    background-color: #b8e0c5;
    border: 1px solid rgba(72, 160, 98, 0.4);
}
:global(.light-theme) .card:hover{
    filter: brightness(0.97);
}
:global(.light-theme) .card h4{
    color: #2c2a29;
}
:global(.light-theme) .description{
    color: #5a554f;
}
:global(.light-theme) .badge-priorite{
    background-color: rgba(0, 0, 0, 0.08);
    color: #3d3a38;
}
:global(.light-theme) .btn-supprimer{
    background: transparent;
    color: #9a9a9f;
    font-size: 1.1em;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
}
:global(.light-theme) .btn-supprimer:hover{
    background-color: rgba(214, 69, 69, 0.12);
    color: #d64545;
}
.tags-list {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 2px;
}
.tag-chip {
    background: rgba(255,255,255,0.1);
    padding: 2px 7px;
    border-radius: 10px;
    font-size: 0.75em;
    color: #c0bfbf;
}
:global(.light-theme) .tag-chip {
    background: rgba(0,0,0,0.08);
    color: #5a554f;
}
.badge-termine {
    font-size: 0.8em;
    padding: 4px 8px;
    background-color: rgba(39, 174, 96, 0.3);
    border-radius: 4px;
    color: #2ecc71;
    align-self: flex-start;
    font-weight: 600;
}
:global(.light-theme) .badge-termine {
    background-color: rgba(39, 174, 96, 0.15);
    color: #27ae60;
}
</style>
 