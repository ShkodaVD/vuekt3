<script setup lang="ts">
import { ref, watch } from 'vue'

// описываем входные параметры компонента
const props = defineProps<{
  modelValue: boolean
  initialText: string
}>()

// создаём функцию emit для отправки событий
const emit = defineEmits(['update:modelValue', 'save', 'close'])

// создаём реактивную переменную editText и заполняем её начальным текстом
const editText = ref(props.initialText)

// следим за изменением initialText извне
watch(() => props.initialText, (newVal) => {
  // если он изменился обновляем editText
  editText.value = newVal
})

// при сохранении
function handleSave() {
  // отправляем событие save с текущим текстом
  emit('save', editText.value)
  // закрываем модалку
  emit('update:modelValue', false)
}

// закрыть не сохраняя
function handleClose() {
  emit('close')
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="modelValue" class="modal-overlay" @click.self="handleClose">
        <div class="modal-content">
          <textarea v-model="editText" rows="4" class="modal-textarea" placeholder="Текст поста..."></textarea>
          <div class="modal-actions">
            <button class="btn-confirm" @click="handleSave">
              Подтвердить
            </button>
            <button class="btn-close-modal" @click="handleClose">
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(147, 197, 253, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border: 2px solid #60A5FA;
  border-radius: 16px;
  padding: 24px;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.modal-textarea {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #BFDBFE;
  border-radius: 12px;
  font-size: 15px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.modal-textarea:focus {
  border-color: #3B82F6;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 16px;
}

.modal-actions button {
  padding: 10px 24px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-confirm {
  background: #3B82F6;
  color: white;
}

.btn-confirm:hover {
  background: #2563EB;
  transform: translateY(-1px);
}

.btn-close-modal {
  background: #EC4899;
  color: white;
}

.btn-close-modal:hover {
  background: #DB2777;
  transform: translateY(-1px);
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.95);
}
</style>