import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Post, Comment } from '@/types/Post'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref<Post[]>([
    {
      id: 1,
      title: "Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.",
      comments: [
        { id: 1, text: "Самый яркий комментарий в этом посте" },
        { id: 2, text: "Один из бессмысленный комментарий в этом посте" }
      ]
    },
    {
      id: 2,
      title: "Краткосрочное вымышленное преломление может выполнять особую роль в пространстве главной роли игрока",
      comments: [
        { id: 1, text: "Очень научно и непонятно" }
      ]
    }
  ])

  // добавить пост
  function addPost(title: string) {
    // добавляем новый объект в массив
    posts.value.push({
      id: Date.now(),
      title,
      comments: []
    })
  }

  // удалить пост
  function deletePost(id: number) {
    // находим индекс поста
    const index = posts.value.findIndex(post => post.id === id)
    // найден ли пост
    if (index !== -1) {
      // удаляем
      posts.value.splice(index, 1)
    }
  }

  // обнавление поста
  function updatePost(id: number, newTitle: string) {
    const index = posts.value.findIndex(post => post.id === id)
    if (index !== -1) {
      // обновляем, если есть текст
      posts.value[index]!.title = newTitle
    }
  }

  // добавляем комментарий
  function addComment(postId: number, text: string) {
    // нужный пост
    const post = posts.value.find(p => p.id === postId)
    // существует
    if (post) {
      // добавляем
      post.comments.push({
        id: Date.now(),
        text
      })
    }
  }


  function deleteComment(postId: number, commentId: number) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      // ищем коммент
      const index = post.comments.findIndex(c => c.id === commentId)
      // нашли
      if (index !== -1) {
        // удалили
        post.comments.splice(index, 1)
      }
    }
  }

  // загружаем данные из localStorage
  function loadFromStorage() {
    // получаем сохранённые данные
    const saved = localStorage.getItem('posts')
    // есть ли они
    if (saved) {
      // преобразуем строку в массив и сохраняем
      posts.value = JSON.parse(saved)
    }
  }

  // сохраняем данные в localStorage
  function saveToStorage() {
    // преобразуем массив в строку и сохраняем
    localStorage.setItem('posts', JSON.stringify(posts.value))
  }

  return {
    posts,
    addPost,
    deletePost,
    updatePost,
    addComment,
    deleteComment,
    loadFromStorage,
    saveToStorage
  }
})