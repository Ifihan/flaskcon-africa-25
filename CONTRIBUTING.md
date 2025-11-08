# Contributing to Meeting Notes Transcriber

Thank you for your interest in contributing to the Meeting Notes Transcriber project! This document provides guidelines for contributing.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Your environment (OS, Python version, etc.)

### Suggesting Enhancements

We welcome enhancement suggestions! Please create an issue with:
- A clear, descriptive title
- Detailed description of the proposed feature
- Use cases and benefits
- Possible implementation approach

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/ifihan/flaskcon-af-2025.git
   cd flaskcon-af-2025
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clear, concise commit messages
   - Follow the existing code style
   - Add comments where necessary
   - Update documentation if needed

4. **Test your changes**
   ```bash
   python main.py
   # Test the application thoroughly
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add: Brief description of your changes"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template with details

## Development Guidelines

### Code Style

- Follow PEP 8 for Python code
- Use meaningful variable and function names
- Keep functions small and focused
- Add docstrings to functions and classes

### Commit Messages

Use clear, descriptive commit messages:
- `Add: New feature description`
- `Fix: Bug description`
- `Update: What was updated`
- `Refactor: What was refactored`
- `Docs: Documentation changes`

### Testing

Before submitting a PR:
- Test the application locally
- Verify Docker build works
- Check that all features work as expected
- Test on different screen sizes (responsive design)

## Project Structure

```
flaskcon-af-2025/
├── app/              # Flask application
├── docs/             # GitHub Pages tutorial
├── Dockerfile        # Container config
├── requirements.txt  # Dependencies
└── main.py          # Entry point
```

## Areas for Contribution

Here are some areas where contributions are especially welcome:

1. **Features**
   - File upload support (PDF, DOCX, TXT)
   - Export to different formats
   - Meeting templates
   - User authentication

2. **UI/UX**
   - Improved styling
   - Dark mode
   - Accessibility improvements
   - Mobile responsiveness

3. **Documentation**
   - Tutorial improvements
   - Code comments
   - API documentation
   - Video tutorials

4. **Testing**
   - Unit tests
   - Integration tests
   - End-to-end tests

5. **DevOps**
   - CI/CD pipeline
   - Automated testing
   - Deployment automation

## Questions?

If you have questions about contributing:
- Open an issue with the "question" label
- Check existing issues and discussions
- Reach out to the maintainers

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
