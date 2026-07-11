# Real-Time Chat Application

A full-stack Real-Time Chat Application built with Django backend and HTML/CSS/JavaScript frontend. Users can register, log in, and exchange messages with other registered users.

## Features

- **User Registration** - Create new accounts with full name, username, email, and password
- **User Login** - Authenticate with username and password
- **View All Users** - See all registered users in the sidebar
- **Send Messages** - Send text messages to any registered user
- **View Conversation History** - See complete chat history with each user
- **Edit Messages** - Edit your own sent messages
- **Delete Messages** - Delete your own sent messages
- **Responsive UI** - Works on desktop and mobile devices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6), Fetch API |
| Backend | Django 4.2, Function-Based Views |
| Database | SQLite3 |

## Project Structure

```
realtime_chat_application/
│── Backend/
│     .env
│     db.py
│     manage.py
│     db.sqlite3
│     RealTimeChat/
│     │    settings.py
│     │    urls.py
│     │    wsgi.py
│     │    asgi.py
│     chat/
│          models.py
│          views.py
│          views_chat.py
│          views_conversation.py
│          urls_user.py
│          urls_chat.py
│          urls_conversation.py
│          admin.py
│          apps.py
│          migrations/
│
└── Frontend/
      index.html
      login.html
      register.html
      dashboard.html
      style.css
      script.js
```

## Setup & Installation

### Prerequisites
- Python 3.8+
- pip

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd realtime_chat_application
   ```

2. **Navigate to Backend directory**
   ```bash
   cd Backend
   ```

3. **Install dependencies**
   ```bash
   pip install django python-dotenv django-cors-headers
   ```

4. **Run migrations**
   ```bash
   python manage.py migrate
   ```

5. **Start the server**
   ```bash
   python manage.py runserver 8000
   ```

6. **Open the application**
   - Home Page: `http://127.0.0.1:8000/static/index.html`
   - Register: `http://127.0.0.1:8000/static/register.html`
   - Login: `http://127.0.0.1:8000/static/login.html`
   - Dashboard: `http://127.0.0.1:8000/static/dashboard.html`

## API Endpoints

### User Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/register/` | Register a new user |
| GET | `/users/` | Get all registered users |
| PUT | `/users/update/<id>/` | Update user details |
| DELETE | `/users/delete/<id>/` | Delete a user |

### Chat Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/chats/send/` | Send a new message |
| GET | `/chats/` | Get all messages |
| PUT | `/chats/update/<id>/` | Edit a message |
| DELETE | `/chats/delete/<id>/` | Delete a message |

### Conversation Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/conversation/` | Get all conversations |
| GET | `/conversation/<username>/` | Get conversations for a user |

## Sample Test Data

### User Registration
```json
{
    "full_name": "Rahul Sharma",
    "username": "rahul",
    "email": "rahul@gmail.com",
    "password": "rahul123",
    "profile_image": "profile.png"
}
```

### Send Message
```json
{
    "sender": "rahul",
    "receiver": "sneha",
    "message": "Hello Sneha!"
}
```

## Environment Variables

The `.env` file contains:
```
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

## License

This project is for educational purposes.
