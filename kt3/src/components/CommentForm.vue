<script setup lang="ts">
import { ref } from 'vue'

// отправляем событие add родительскому компоненту
const emit = defineEmits(['add'])
const newComment = ref('')

// при добавлении коментария будет работать
function addComment() {
    // проверяет, не пустой ли комментарий
    if (newComment.value.trim()) {
        // отправляет событие add родительскому компоненту и передаёт ему текст комментария
        emit('add', newComment.value.trim())
        // очищает поле ввода
        newComment.value = ''
    }
}
</script>

<template>
    <form @submit.prevent="addComment" class="comment-form">
        <input v-model="newComment" type="text" placeholder="Новый комментарий ..." class="comment-input">
        <button type="submit" class="btn-add">
            Добавить
        </button>
    </form>
</template>

<style scoped>
.comment-form {
    display: flex;
    gap: 10px;
    margin-bottom: 12px;
}

.comment-input {
    flex: 1;
    padding: 10px 14px;
    border: 2px solid #BFDBFE;
    border-radius: 10px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
}

.comment-input:focus {
    border-color: #3B82F6;
}

.btn-add {
    padding: 10px 20px;
    background: #3B82F6;
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-add:hover {
    background: #2563EB;
    transform: translateY(-1px);
}
</style>