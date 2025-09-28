# 🤝 Contributing to BITMALL

Thank you for your interest in contributing to BITMALL! This document provides guidelines and instructions for contributing to the project.

## 📋 Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)

## 📜 Code of Conduct

### Our Pledge
We are committed to making participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards
- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- Git installed
- MongoDB Atlas account (for database)
- Code editor (VS Code recommended)

### Fork and Clone
1. Fork the repository on GitHub
2. Clone your fork locally:
```bash
git clone https://github.com/yourusername/bitmall-mvp.git
cd bitmall-mvp
```

3. Add upstream remote:
```bash
git remote add upstream https://github.com/original/bitmall-mvp.git
```

## 🛠️ Development Setup

### Install Dependencies
```bash
# Install root dependencies
npm install

# Install all project dependencies
npm run install-all
```

### Environment Setup
1. Create `backend/.env`:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Start Development
```bash
# Start both backend and frontend
npm run dev

# Or start individually
npm run server  # Backend only
npm run client  # Frontend only
```

## 📝 Contributing Guidelines

### Types of Contributions
- 🐛 **Bug fixes**
- ✨ **New features**
- 📚 **Documentation improvements**
- 🎨 **UI/UX enhancements**
- ⚡ **Performance optimizations**
- 🧪 **Tests**

### Before You Start
1. Check existing issues and PRs
2. Create an issue for major changes
3. Discuss your approach in the issue
4. Wait for maintainer approval for large features

### Branch Naming Convention
- `feature/description` - New features
- `bugfix/description` - Bug fixes
- `docs/description` - Documentation
- `refactor/description` - Code refactoring
- `test/description` - Adding tests

Example: `feature/add-staking-system`

## 🔄 Pull Request Process

### 1. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes
- Follow coding standards
- Add tests if applicable
- Update documentation
- Test your changes thoroughly

### 3. Commit Changes
```bash
git add .
git commit -m "feat: add new feature description"
```

### 4. Push and Create PR
```bash
git push origin feature/your-feature-name
```

Create a pull request with:
- Clear title and description
- Reference related issues
- Screenshots for UI changes
- Test results

### 5. PR Review Process
- Maintainers will review your PR
- Address feedback promptly
- Keep PR updated with main branch
- PR will be merged after approval

## 💻 Coding Standards

### JavaScript/React
- Use ES6+ features
- Follow React hooks patterns
- Use functional components
- Implement proper error handling
- Add PropTypes for components

### CSS
- Follow BITMALL theme colors
- Use consistent naming (kebab-case)
- Maintain responsive design
- Add smooth transitions
- Optimize for performance

### Backend
- Use async/await for promises
- Implement proper error handling
- Add input validation
- Follow RESTful API conventions
- Add proper logging

### File Structure
```
frontend/src/
├── components/     # Reusable components
├── pages/         # Page components
├── hooks/         # Custom hooks
├── utils/         # Utility functions
└── styles/        # Global styles

backend/
├── models/        # Database models
├── routes/        # API routes
├── middleware/    # Custom middleware
└── utils/         # Utility functions
```

## 🧪 Testing Guidelines

### Frontend Testing
- Test user interactions
- Verify responsive design
- Check cross-browser compatibility
- Test authentication flows

### Backend Testing
- Test API endpoints
- Verify database operations
- Test authentication middleware
- Check error handling

### Manual Testing
Follow the checklist in [TESTING.md](./TESTING.md)

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex logic
- Update README for new features
- Add inline comments for clarity

### API Documentation
- Document new endpoints
- Include request/response examples
- Update Postman collections
- Add error response codes

## 🎨 Design Guidelines

### BITMALL Theme
- **Primary Color**: #FFD700 (Gold)
- **Background**: #000000 (Black)
- **Text**: #FFFFFF (White)
- **Gray**: #9CA3AF
- **Success**: #10B981
- **Error**: #EF4444

### UI Principles
- Maintain dark theme consistency
- Use gold accents sparingly
- Ensure high contrast for accessibility
- Add smooth animations
- Keep mobile-first approach

## 🚨 Issue Reporting

### Bug Reports
Include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Screenshots if applicable

### Feature Requests
Include:
- Clear use case
- Detailed description
- Mockups if applicable
- Implementation suggestions

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For questions and ideas
- **Email**: support@bitmall.com

## 🏆 Recognition

Contributors will be:
- Listed in README.md
- Mentioned in release notes
- Invited to maintainer team (for significant contributions)

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to BITMALL!** 🚀

Your contributions help make BITMALL better for everyone in the crypto community.
