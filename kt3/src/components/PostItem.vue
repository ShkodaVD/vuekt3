<script setup lang="ts">
import { ref, watch } from 'vue'
import ModalWindow from './ModalWindow.vue'
import CommentItem from './CommentItem.vue'
import CommentForm from './CommentForm.vue'
import type { Post } from '@/types/Post'

// описываем входные параметры компонента
const props = defineProps<{
  post: Post
}>()

// создаём функцию emit для отправки событий
const emit = defineEmits(['delete', 'update', 'addComment', 'deleteComment'])

// редактируем ли сейчас пост
const isEditing = ref(false)
// заголовок поста
const input = ref(props.post.title)
// открыто ли модальное окно
const isModalOpen = ref(false)
// показывать ли комментарии
const isShowComments = ref(false)

// следим за изменением заголовка поста извне
watch(() => props.post.title, (newVal) => {
  // если изменился обновляем input
  input.value = newVal
})

// сохранить редактирование
function saveEdit() {
  // текст не пустой и действительно изменился
  if (input.value.trim() && input.value !== props.post.title) {
    // отправляем событие обновления поста
    emit('update', props.post.id, input.value.trim())
  }
  // завершаем режим редактирования
  isEditing.value = false
}

function openEditModal() {
  // подставляем актуальный текст в поле
  input.value = props.post.title
  // открываем модалку
  isModalOpen.value = true
}

// обработка сохранения из модального окна
function handleModalSave(newText: string) {
  // отправляем обновлённый текст
  emit('update', props.post.id, newText)
}

// переключение отображения комментариев
function toggleComments() {
  // показать или скрыть
  isShowComments.value = !isShowComments.value
}

// обработка добавления комментария
function handleAddComment(text: string) {
  // отправляем событие с id поста и текстом комментария
  emit('addComment', props.post.id, text)
}

// обработка удаления комментария
function handleDeleteComment(commentId: number) {
  // передаём id поста и id комментария
  emit('deleteComment', props.post.id, commentId)
}

// удаление поста
function handleDelete() {
  // сообщаем родителю, какой пост удалить
  emit('delete', props.post.id)
}
</script>

<template>
  <article class="post-card">
    <div class="post-content">
      <p v-if="!isEditing" class="post-text">{{ post.title }}</p>
      <textarea v-else v-model="input" rows="3" class="post-edit-input" placeholder="Текст поста..."></textarea>
    </div>

    <div v-if="isShowComments" class="comments-inline">
      <CommentForm @add="handleAddComment" />

      <div class="comments-list">
        <CommentItem v-for="comment in post.comments" :key="comment.id" :comment="comment"
          @delete="handleDeleteComment" />
      </div>
    </div>

    <div class="post-actions">
      <button class="btn-comments" @click="toggleComments">
        <span class="comment-text">
          {{ isShowComments ? 'Спрятать' : 'Комментарии' }}
        </span>
        <span class="comment-count">
          Количество комментариев - {{ post.comments.length }}
        </span>
      </button>

      <div class="post-buttons">
        <button v-if="!isEditing" class="btn-edit" @click="openEditModal">
          Изменить
        </button>
        <button v-else class="btn-save" @click="saveEdit">
          Сохранить
        </button>
        <button class="btn-delete" @click="handleDelete">
          Удалить
        </button>
      </div>
    </div>

    <ModalWindow v-model="isModalOpen" :initial-text="post.title" @save="handleModalSave" @close="() => { }" />
  </article>
</template>

<style scoped>
.post-card {
  background: white;
  border: 2px solid #60A5FA;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
}

.post-content {
  margin-bottom: 16px;
}

.post-text {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: #1E293B;
  word-break: break-word;
}

.post-edit-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #BFDBFE;
  border-radius: 12px;
  font-size: 15px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
}

.post-edit-input:focus {
  border-color: #3B82F6;
}

.comments-inline {
  margin: 16px 0;
  padding: 16px 0;
  border-top: 1px solid #BFDBFE;
  border-bottom: 1px solid #BFDBFE;
}

.comments-list {
  margin-top: 12px;
}

.post-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-comments {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #3B82F6;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-comments:hover {
  background: #2563EB;
  transform: translateY(-1px);
}

.comment-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: #FDE047;
  color: #1E293B;
  border-radius: 50%;
  font-weight: bold;
  font-size: 14px;
}

.comment-text {
  font-weight: 500;
}

.comment-count {
  color: #60A5FA;
  font-size: 13px;
}

.post-buttons {
  display: flex;
  gap: 10px;
}

.post-buttons button {
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit {
  background: #3B82F6;
  color: white;
}

.btn-edit:hover {
  background: #2563EB;
  transform: translateY(-1px);
}

.btn-save {
  background: #10B981;
  color: white;
}

.btn-save:hover {
  background: #059669;
  transform: translateY(-1px);
}

.btn-delete {
  background: #EC4899;
  color: white;
}

.btn-delete:hover {
  background: #DB2777;
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .post-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-comments {
    justify-content: flex-start;
  }

  .post-buttons {
    justify-content: flex-end;
  }
}
</style>