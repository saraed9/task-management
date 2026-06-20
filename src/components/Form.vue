<script setup>
import {ref} from 'vue'

const props=defineProps({
  tacheInitiale:{
    type:Object,
    default:null
  }
})
const emit= defineEmits(['enregistrer','annuler'])//les evenements

const titre=ref(props.tacheInitiale?.titre || '')
const description=ref(props.tacheInitiale?.description || '')
const priorite=ref(props.tacheInitiale?.priorite || 'Moyenne')//par default
//tag
const tagInput=ref('')
const tags=ref(props.tacheInitiale?.tags || [])

const ajouterTag=()=>{
  const t=tagInput.value.trim()
  if(t && !tags.value.includes(t)) tags.value.push(t)
  tagInput.value=''
}
const retirerTag=(tag)=>{
  tags.value=tags.value.filter(t=> t !==tag)
}

const soumettreFormulaire= ()=>{
    //verif:titre non vide
    if(!titre.value.trim()){
        alert("Le titre est obligatoire !")
        return
    }
    //le tag avant nessecite Entree, donc on change ca pour qu'il soit enregistrer sans necessairement Entree
    if(tagInput.value.trimEnd() && !tags.value.includes(tagInput.value.trim())){
      tags.value.push(tagInput.value.trim())
    }
    //On envoie les donnes 
    emit('enregistrer',{
        titre:titre.value,
        description:description.value,
        priorite:priorite.value,
        tags: tags.value
    })
    //reinitialisation des champs pour la prochaine fois
    titre.value=''
    description.value=''
    priorite.value='Moyenne'
    tags.value=[]
}
</script>

<template>
    <div class="form-container">
        <h3>{{tacheInitiale ? 'Modifier la tache' : 'Nouvelle tache?'}}</h3>
        <form @submit.prevent="soumettreFormulaire">
            <div class="form-group">
                <input 
                   type="text"
                   v-model="titre"
                   placeholder="Nom de la tache..."
                   required
                />
            </div>
            <div class="form-group">
                <textarea
                  v-model="description"
                  placeholder="Ajouter une description..."
                  rows="3"
                ></textarea>
            </div>
            <div class="form-group priorite-group">
                <label>Priorite: </label>
                <select v-model="priorite">
                    <option value="Faible">Faible</option>
                    <option value="Moyenne">Moyenne</option>
                    <option value="Haute">Haute</option>
                </select>
            </div>
            <div class="form-group">
              <div class="tags-input">
                <span v-for="tag in tags" :key="tag" class="tag-chip">
                  #{{ tag }}
                  <span @click="retirerTag(tag)" class="tag-remove">x</span>
                </span>
                <input
                    type="text"
                    v-model="tagInput"
                    placeholder="Ajouter un tag"
                    @keydown.enter.prevent="ajouterTag"
                />
              </div>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-annuler" @click="emit('annuler')">Annuler</button>
                <button type="submit" class="btn-valider">Enregistrer</button>
            </div>
        </form>
    </div>
</template>

<style scoped>
.form-container{
    background-color: #262626;
    border-radius: 12px;
  padding: 20px;
  max-width: 400px;
  width: 100%;
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); 
  font-family: sans-serif;
}
h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 1.3em;
  font-weight: 600;
}
.form-group{
    margin-bottom:16px;
}
/*champ de saisie*/
input[type="text"],textarea,select{
    width:100%;
    background-color: transparent;
    border:none;
    border-bottom:1px solid #444444;
    color:#ffffff;
    padding:8px 4px;
    font-size:1em;
    outline:none;
    box-sizing:border-box;
}
/*changement de souleur lors du clique dans un champ*/
input[type="text"]:focus, textarea:focus, select:focus {
  border-bottom-color: #9a9a9f;
}

textarea {
  resize: none; /* Empeche de deformer la boete */
}
.priorite-group{
    display:flex;
    align-items:center;
    gap:12px;
}
.priorite-group label {
  color: #8a8a8f;
  font-size: 0.95em;
  white-space: nowrap;
}

select {
  cursor: pointer;
  background-color: #262626;
}

.form-actions{
    display:flex;
    justify-content: flex-end;
    gap:12px;
    margin-top:24px;
}
button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  font-size: 0.95em;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}
.btn-annuler {
  background-color: transparent;
  color: #8a8a8f;
}

.btn-annuler:hover {
  color: #ffffff;
}

.btn-valider {
  background-color: #777677;
  color: #ffffff;
}

.btn-valider:hover {
  background-color: #9a9a9f;
}
.tags-input {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px 4px;
    border-bottom: 1px solid #444;
    align-items: center;
}
.tags-input input {
    border: none;
    background: transparent;
    color: #fff;
    outline: none;
    font-size: 0.9em;
    min-width: 120px;
}
.tag-chip {
    background: rgba(119,118,119,0.4);
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 0.8em;
    display: flex;
    align-items: center;
    gap: 4px;
    color: #fff;
}
.tag-remove {
    cursor: pointer;
    opacity: 0.6;
}
.tag-remove:hover { opacity: 1; }
</style>