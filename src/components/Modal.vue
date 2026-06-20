<script setup>
defineProps({
    visible:{
        type:Boolean,
        required: true
    }
})
defineEmits(['click'])
</script>
<template>
    <Teleport to="body">
        <div v-if="visible" class="modal-overlay" @click.self="$emit('click')">
        <slot></slot>
    </div>
    </Teleport>
</template>
<style scoped>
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