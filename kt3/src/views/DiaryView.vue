<script setup lang="ts">
import { onMounted, ref } from 'vue'
import PostItem from '@/components/PostItem.vue'
import { usePostsStore } from '@/stores/counter'

// подключаем хранилище (store), где лежат посты и логика работы с ними
const store = usePostsStore()
const newPostTitle = ref('')

// при загрузке компонента загружаем посты из localStorage
onMounted(() => {
  store.loadFromStorage()
})

// функция для сохранения
function savePosts() {
  store.saveToStorage()
}

// добавление
function addPost() {
  // не пустая строка
  if (newPostTitle.value.trim()) {
    // добавить пост
    store.addPost(newPostTitle.value.trim())
    // очищаем после ввода
    newPostTitle.value = ''
    // сохраняем
    savePosts()
  }
}

function handleDeletePost(id: number) {
  store.deletePost(id)
  savePosts()
}

function handleUpdatePost(id: number, newTitle: string) {
  store.updatePost(id, newTitle)
  savePosts()
}

function handleAddComment(postId: number, text: string) {
  store.addComment(postId, text)
  savePosts()
}

function handleDeleteComment(postId: number, commentId: number) {
  store.deleteComment(postId, commentId)
  savePosts()
}
</script>

<template>
  <div class="diary-page">
    <div class="add-post-form">
      <input v-model="newPostTitle" type="text" placeholder="Новый пост ..." class="post-input" @keyup.enter="addPost">
      <button class="btn-add-post" @click="addPost">
        Добавить
      </button>
    </div>

    <div class="posts-list">
      <PostItem v-for="post in store.posts" :key="post.id" :post="post" @delete="handleDeletePost"
        @update="handleUpdatePost" @add-comment="handleAddComment" @delete-comment="handleDeleteComment" />
    </div>

    <p v-if="store.posts.length === 0" class="empty-state">
      Пока нет постов. Создайте первый!
    </p>
  </div>
</template>

<style scoped>
.diary-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 32px 24px;
}

.add-post-form {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
  background: white;
  border: 2px solid #60A5FA;
  border-radius: 16px;
  padding: 16px;
}

.post-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #BFDBFE;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.post-input:focus {
  border-color: #3B82F6;
}

.btn-add-post {
  padding: 12px 28px;
  background: #3B82F6;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-add-post:hover {
  background: #2563EB;
  transform: translateY(-1px);
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.empty-state {
  text-align: center;
  color: #64748B;
  font-size: 16px;
  padding: 48px 24px;
  background: white;
  border: 2px dashed #BFDBFE;
  border-radius: 16px;
}
</style>