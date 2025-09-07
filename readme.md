# TaskMaster - Todo List Application ✅

A modern, responsive Todo List web application built with vanilla JavaScript and Bootstrap 5. Features local storage persistence, intuitive task management, and a clean user interface.

![Todo List](https://img.shields.io/badge/JavaScript-ES6+-yellow) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-blue) ![Responsive](https://img.shields.io/badge/Design-Responsive-green)

## ✨ Features

- ➕ **Add Tasks** with titles and descriptions
- 👀 **View Tasks** in organized table format
- 🗑️ **Delete Tasks** with single-click operation
- 💾 **Local Storage** for data persistence
- 📱 **Responsive Design** works on all devices
- 🎨 **Clean UI** with Bootstrap components
- ⚡ **Fast & Lightweight** vanilla JavaScript

## 🚀 Live Demo

http://127.0.0.1:5500/

## 📦 Installation

1. **Clone the repository**
    git clone https://github.com/yourusername/taskmaster-todo.git

2. **Navigate to project directory**
    cd taskmaster-todo

3. **Open in browser**
    open index.html
    Or simply double-click the index.html file.

## 🛠️ Technologies Used
- HTML5 - Semantic markup
- CSS3 - Styling and responsiveness
- JavaScript ES6+ - Core functionality
- Bootstrap 5.3 - UI components and layout
- LocalStorage API - Data persistence
- Google Fonts - Typography

## 📖 How to Use

1. **Add a Task**
- Enter title in "Title" field
- Add description (optional)
- Click "Add to list" button

2. **View Tasks**
- All tasks display in table format
- Tasks persist after browser restart

3. **Delete Tasks**
- Click "Delete" button next to any task
- Immediate removal from list and storage

## 🔧 Core Functions
- getAndUpdate()    
    Handles task addition and localStorage updates

- update()
    Dynamically updates task table from storage

- deleted()
    Manages task deletion with index-based removal

## 💾 Data Storage
Uses browser's localStorage with JSON serialization:
- localStorage.setItem('itemJson', JSON.stringify(itemJsonArray));

## 🌟 Future Enhancements
- Edit existing tasks
- Task categories/tags
- Due dates and reminders
- Task prioritization
- Dark/Light theme toggle
- Export/Import tasks
- Drag and drop reordering

## 🤝 Contributing
1. Fork the project
2. Create your feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

## 📄 License
This project is licensed under the MIT License - see the LICENSE.md file for details.

## 👨‍💻 Author
@shayansk10

## 🙏 Acknowledgments
- Bootstrap team for awesome UI components
- MDN Web Docs for JavaScript references
- Stack Overflow community

### ⭐ Star this repo if you found it helpful!