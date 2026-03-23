<script setup lang="ts">
defineProps<{
  comment: {
    id: number
    text: string
  }
}>()

// отправляем родителю delete чтобы удалить комментарий
const emit = defineEmits(['delete'])
</script>

<template>
  <div class="comment-item">
    <div class="comment-content">
      <p class="comment-text">{{ comment.text }}</p>
    </div>
    <button class="btn-delete-comment" @click="emit('delete', comment.id)">
      Удалить
    </button>
  </div>
</template>

<style scoped>
.comment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #F0F9FF;
  border: 2px solid #BFDBFE;
  border-radius: 10px;
  margin-bottom: 8px;
}

.comment-content {
  flex: 1;
}

.comment-text {
  margin: 0;
  font-size: 14px;
  color: #1E293B;
  line-height: 1.5;
}

.btn-delete-comment {
  padding: 8px 16px;
  background: #EC4899;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}

.btn-delete-comment:hover {
  background: #DB2777;
  transform: translateY(-1px);
}
</style>