<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goToDiary() {
    router.push('/')
}
</script>

<template>
    <div class="home-page">
        <h1>Привет!</h1>
        <p>Это дополнительная страница для демонстрации роутинга.</p>
        <button @click="goToDiary" class="btn-primary">
            Перейти к дневнику
        </button>
    </div>
</template>

<style scoped>
.home-page {
    max-width: 600px;
    margin: 100px auto;
    text-align: center;
    padding: 40px;
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
}

.home-page h1 {
    font-size: 32px;
    color: #1f2937;
    margin: 0 0 16px;
}

.home-page p {
    color: #6b7280;
    margin: 0 0 32px;
    font-size: 16px;
}

.btn-primary {
    padding: 14px 32px;
    background: #4f46e5;
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.2s, background 0.2s;
}

.btn-primary:hover {
    background: #4338ca;
    transform: translateY(-2px);
}
</style>