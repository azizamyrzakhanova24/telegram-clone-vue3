import { defineStore } from 'pinia'

export const useChatStore = defineStore('chat', {
  state: () => ({
    chats: [
      { id: 1, name: 'Vue 3 Developers', avatar: 'https://placehold.co/40', lastMessage: 'Pinia state management setup', unread: 2 },
      { id: 2, name: 'Ant Design Vue Team', avatar: 'https://placehold.co/40', lastMessage: 'Check out the new components!', unread: 0 },
      { id: 3, name: 'KBTU Study Group', avatar: 'https://placehold.co/40', lastMessage: 'Bonus task deadline is today!', unread: 5 }
    ],
    activeChatId: 1,
    searchQuery: '',
    messages: {
      1: [
        { id: 1, sender: 'Alice', text: 'Hey everyone, welcome to the Vue 3 channel!', time: '10:00', sentByMe: false },
        { id: 2, sender: 'Me', text: 'Thanks! Working on the Telegram clone bonus task.', time: '10:05', sentByMe: true }
      ],
      2: [
        { id: 1, sender: 'AntD Bot', text: 'Welcome to Ant Design Vue!', time: '09:00', sentByMe: false }
      ],
      3: [
        { id: 1, sender: 'Professor', text: 'Do not forget to upload to git repo.', time: '08:30', sentByMe: false }
      ]
    }
  }),
  getters: {
    filteredChats(state) {
      if (!state.searchQuery) return state.chats
      return state.chats.filter(c => c.name.toLowerCase().includes(state.searchQuery.toLowerCase()))
    },
    currentMessages(state) {
      return state.messages[state.activeChatId] || []
    },
    activeChat(state) {
      return state.chats.find(c => c.id === state.activeChatId) || state.chats[0]
    }
  },
  actions: {
    setActiveChat(id) {
      this.activeChatId = id
      const chat = this.chats.find(c => c.id === id)
      if (chat) chat.unread = 0
    },
    sendMessage(text) {
      if (!text.trim()) return
      if (!this.messages[this.activeChatId]) {
        this.messages[this.activeChatId] = []
      }
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      this.messages[this.activeChatId].push({
        id: Date.now(),
        sender: 'Me',
        text,
        time: now,
        sentByMe: true
      })
      const chat = this.chats.find(c => c.id === this.activeChatId)
      if (chat) chat.lastMessage = text
    },
    setSearchQuery(query) {
      this.searchQuery = query
    }
  }
})