<template>
  <a-layout class="chat-layout">
    <a-layout-sider width="320" theme="light" class="chat-sidebar">
      <div class="sidebar-header">
        <a-input-search
          v-model:value="searchQuery"
          placeholder="Search chats"
          @change="onSearchChange"
          allow-clear
        />
        <a-button type="text" @click="logout" style="margin-top: 8px;">Logout</a-button>
      </div>
      <a-list
        item-layout="horizontal"
        :data-source="chatStore.filteredChats"
        class="chat-list"
      >
        <template #renderItem="{ item }">
          <a-list-item
            class="chat-item"
            :class="{ active: item.id === chatStore.activeChatId }"
            @click="chatStore.setActiveChat(item.id)"
          >
            <a-list-item-meta :description="item.lastMessage">
              <template #title>
                <span>{{ item.name }}</span>
              </template>
              <template #avatar>
                <a-avatar :src="item.avatar" />
              </template>
            </a-list-item-meta>
            <a-badge v-if="item.unread > 0" :count="item.unread" />
          </a-list-item>
        </template>
      </a-list>
    </a-layout-sider>

    <a-layout class="chat-window-layout">
      <a-layout-header class="chat-header">
        <div class="chat-header-info">
          <a-avatar :src="chatStore.activeChat.avatar" />
          <span class="chat-title">{{ chatStore.activeChat.name }}</span>
        </div>
      </a-layout-header>

      <a-layout-content class="chat-content">
        <div class="messages-container">
          <div
            v-for="msg in chatStore.currentMessages"
            :key="msg.id"
            class="message-bubble"
            :class="{ 'sent-by-me': msg.sentByMe, 'sent-by-other': !msg.sentByMe }"
          >
            <div class="sender-name" v-if="!msg.sentByMe">{{ msg.sender }}</div>
            <div class="message-text">{{ msg.text }}</div>
            <div class="message-time">{{ msg.time }}</div>
          </div>
        </div>
      </a-layout-content>

      <a-layout-footer class="chat-footer">
        <a-input-group compact style="display: flex;">
          <a-input
            v-model:value="newMessageText"
            placeholder="Write a message..."
            @pressEnter="send"
            style="flex: 1;"
          />
          <a-button type="primary" @click="send">Send</a-button>
        </a-input-group>
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChatStore } from '../stores/chat'
import { useAuthStore } from '../stores/auth'

const chatStore = useChatStore()
const authStore = useAuthStore()
const router = useRouter()
const searchQuery = ref('')
const newMessageText = ref('')

const onSearchChange = (e) => {
  chatStore.setSearchQuery(e.target.value)
}

const send = () => {
  if (!newMessageText.value.trim()) return
  chatStore.sendMessage(newMessageText.value)
  newMessageText.value = ''
}

const logout = () => {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

<style scoped>
.chat-layout { height: 100vh; }
.chat-sidebar { border-right: 1px solid #f0f0f0; display: flex; flex-direction: column; }
.sidebar-header { padding: 16px; }
.chat-list { overflow-y: auto; flex: 1; }
.chat-item { padding: 12px 16px; cursor: pointer; }
.chat-item:hover, .chat-item.active { background: #e6f7ff; }
.chat-window-layout { background: #fff; display: flex; flex-direction: column; }
.chat-header { background: #fff; border-bottom: 1px solid #f0f0f0; display: flex; align-items: center; padding: 0 24px; }
.chat-header-info { display: flex; align-items: center; gap: 12px; }
.chat-title { font-weight: bold; font-size: 16px; }
.chat-content { flex: 1; padding: 24px; overflow-y: auto; background: #f5f7fa; }
.messages-container { display: flex; flex-direction: column; gap: 12px; }
.message-bubble { max-width: 60%; padding: 10px 14px; border-radius: 8px; word-break: break-word; }
.sent-by-me { align-self: flex-end; background: #95ec69; }
.sent-by-other { align-self: flex-start; background: #ffffff; border: 1px solid #e8e8e8; }
.sender-name { font-size: 12px; color: #888; margin-bottom: 2px; }
.message-time { font-size: 10px; color: #999; text-align: right; margin-top: 4px; }
.chat-footer { background: #fff; border-top: 1px solid #f0f0f0; padding: 12px 24px; }
</style>