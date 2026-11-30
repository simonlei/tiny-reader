<script setup lang="ts">
import BaseDialog from './BaseDialog.vue'

defineProps<{
  open: boolean
  version: string
  notes: string | null
  installing: boolean
  error: string
}>()

const emit = defineEmits<{ close: []; install: [] }>()
</script>

<template>
  <BaseDialog :open="open" title="发现新版本" :width="440" @close="emit('close')">
    <p class="lead">新版本 {{ version }} 可以安装。</p>
    <div class="notes">{{ notes || '本次发布没有说明。' }}</div>
    <p v-if="error" class="error">{{ error }}</p>
    <p class="tip text-mute">安装完成后应用会自动重启。选择稍后会在下次启动时再询问。</p>
    <template #footer>
      <button :disabled="installing" @click="emit('close')">稍后</button>
      <button class="primary" :disabled="installing" @click="emit('install')">
        {{ installing ? '下载并安装中…' : '安装新版本' }}
      </button>
    </template>
  </BaseDialog>
</template>

<style scoped>
.lead {
  margin: 0 0 10px;
  font-size: 13px;
}
.notes {
  font-size: 12.5px;
  white-space: pre-wrap;
  max-height: 180px;
  overflow-y: auto;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-alt);
  color: var(--text-dim);
}
.error {
  margin: 10px 0 0;
  font-size: 12.5px;
  color: var(--danger);
  word-break: break-all;
}
.tip {
  margin: 10px 0 0;
  font-size: 11.5px;
}
</style>
