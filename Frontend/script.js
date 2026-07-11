const API_BASE = window.location.origin;

// Utility functions
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '/login/';
}

function getInitials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

// ==================== REGISTER PAGE ====================
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const errorEl = document.getElementById('registerError');
        const successEl = document.getElementById('registerSuccess');
        errorEl.textContent = '';
        successEl.textContent = '';

        const data = {
            full_name: document.getElementById('fullName').value.trim(),
            username: document.getElementById('username').value.trim(),
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value,
        };

        try {
            const response = await fetch(`${API_BASE}/users/register/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if (response.ok) {
                successEl.textContent = 'Registration successful! Redirecting to login...';
                setTimeout(() => { window.location.href = '/login/'; }, 1500);
            } else {
                errorEl.textContent = result.error || 'Registration failed';
            }
        } catch (err) {
            errorEl.textContent = 'Server error. Please try again later.';
        }
    });
}

// ==================== LOGIN PAGE ====================
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const errorEl = document.getElementById('loginError');
        errorEl.textContent = '';

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${API_BASE}/users/`);
            const users = await response.json();
            const user = users.find(u => u.username === username && u.password === password);
            if (user) {
                setCurrentUser(user);
                window.location.href = '/dashboard/';
            } else {
                errorEl.textContent = 'Invalid username or password';
            }
        } catch (err) {
            errorEl.textContent = 'Server error. Please try again later.';
        }
    });
}

// ==================== DASHBOARD PAGE ====================
if (document.getElementById('chatMessages')) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = '/login/';
        return;
    }

    let selectedUser = null;
    let selectedMessageId = null;
    let editingMessageId = null;

    const usersList = document.getElementById('usersList');
    const chatMessages = document.getElementById('chatMessages');
    const chatHeader = document.getElementById('chatHeader');
    const chatUserName = document.getElementById('chatUserName');
    const chatUserStatus = document.getElementById('chatUserStatus');
    const chatInputArea = document.getElementById('chatInputArea');
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const chatActions = document.getElementById('chatActions');
    const editBtn = document.getElementById('editBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const editBar = document.getElementById('editBar');
    const editInput = document.getElementById('editInput');
    const saveEditBtn = document.getElementById('saveEditBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    // Set current user info
    document.getElementById('currentUserName').textContent = currentUser.full_name;
    document.getElementById('currentUserUsername').textContent = '@' + currentUser.username;
    document.getElementById('userAvatar').textContent = getInitials(currentUser.full_name);

    // Load users
    async function loadUsers() {
        try {
            const response = await fetch(`${API_BASE}/users/`);
            const users = await response.json();
            const otherUsers = users.filter(u => u.username !== currentUser.username);
            usersList.innerHTML = '';
            otherUsers.forEach(user => {
                const item = document.createElement('div');
                item.className = 'user-item';
                if (selectedUser && selectedUser.username === user.username) {
                    item.classList.add('active');
                }
                item.innerHTML = `
                    <div class="user-item-avatar">${getInitials(user.full_name)}</div>
                    <div class="user-item-info">
                        <div class="user-item-name">${user.full_name}</div>
                        <div class="user-item-email">@${user.username}</div>
                    </div>
                `;
                item.addEventListener('click', () => selectUser(user));
                usersList.appendChild(item);
            });
        } catch (err) {
            console.error('Failed to load users:', err);
        }
    }

    // Select a user to chat with
    function selectUser(user) {
        selectedUser = user;
        selectedMessageId = null;
        editingMessageId = null;
        chatUserName.textContent = user.full_name;
        chatUserStatus.textContent = '@' + user.username;
        chatInputArea.style.display = 'flex';
        chatActions.style.display = 'none';
        editBar.style.display = 'none';
        messageInput.focus();
        loadUsers();
        loadMessages();
    }

    // Load messages
    async function loadMessages() {
        if (!selectedUser) return;
        try {
            const response = await fetch(`${API_BASE}/conversation/${currentUser.username}/`);
            const conversations = await response.json();
            const conv = conversations.find(c => c.with_user === selectedUser.username);
            chatMessages.innerHTML = '';

            if (conv && conv.messages.length > 0) {
                conv.messages.forEach(msg => {
                    appendMessage(msg);
                });
                chatMessages.scrollTop = chatMessages.scrollHeight;
            } else {
                chatMessages.innerHTML = `
                    <div class="empty-chat">
                        <div class="empty-icon">&#128172;</div>
                        <p>No messages yet. Say hello!</p>
                    </div>
                `;
            }
        } catch (err) {
            console.error('Failed to load messages:', err);
        }
    }

    function appendMessage(msg) {
        const isSent = msg.sender === currentUser.username;
        const div = document.createElement('div');
        div.className = `message ${isSent ? 'sent' : 'received'}`;
        div.dataset.chatId = msg.chat_id;
        div.innerHTML = `
            <div class="message-bubble">${escapeHtml(msg.message)}</div>
            <div class="message-meta">${msg.sender} &middot; ${msg.sent_at}</div>
        `;
        div.addEventListener('click', () => {
            document.querySelectorAll('.message.selected').forEach(m => m.classList.remove('selected'));
            div.classList.add('selected');
            selectedMessageId = msg.chat_id;
            if (isSent) {
                chatActions.style.display = 'flex';
            } else {
                chatActions.style.display = 'none';
            }
        });
        chatMessages.appendChild(div);
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Send message
    async function sendMessage() {
        const text = messageInput.value.trim();
        if (!text || !selectedUser) return;

        try {
            const response = await fetch(`${API_BASE}/chats/send/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sender: currentUser.username,
                    receiver: selectedUser.username,
                    message: text,
                }),
            });
            if (response.ok) {
                messageInput.value = '';
                loadMessages();
            }
        } catch (err) {
            console.error('Failed to send message:', err);
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });

    // Edit message
    editBtn.addEventListener('click', function() {
        if (!selectedMessageId) return;
        editingMessageId = selectedMessageId;
        const msgEl = document.querySelector(`.message[data-chat-id="${selectedMessageId}"] .message-bubble`);
        if (msgEl) {
            editInput.value = msgEl.textContent;
            editBar.style.display = 'flex';
            chatActions.style.display = 'none';
            editInput.focus();
        }
    });

    saveEditBtn.addEventListener('click', async function() {
        if (!editingMessageId) return;
        const text = editInput.value.trim();
        if (!text) return;

        try {
            const response = await fetch(`${API_BASE}/chats/update/${editingMessageId}/`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text }),
            });
            if (response.ok) {
                editBar.style.display = 'none';
                editingMessageId = null;
                selectedMessageId = null;
                loadMessages();
            }
        } catch (err) {
            console.error('Failed to edit message:', err);
        }
    });

    cancelEditBtn.addEventListener('click', function() {
        editBar.style.display = 'none';
        editingMessageId = null;
    });

    // Delete message
    deleteBtn.addEventListener('click', async function() {
        if (!selectedMessageId) return;
        if (!confirm('Are you sure you want to delete this message?')) return;

        try {
            const response = await fetch(`${API_BASE}/chats/delete/${selectedMessageId}/`, {
                method: 'DELETE',
            });
            if (response.ok) {
                selectedMessageId = null;
                chatActions.style.display = 'none';
                loadMessages();
            }
        } catch (err) {
            console.error('Failed to delete message:', err);
        }
    });

    // Logout
    logoutBtn.addEventListener('click', logout);

    // Initial load
    loadUsers();
}
