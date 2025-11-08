let currentPage = 0;
let steps = [];
const pageContent = document.getElementById('pageContent');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');
const progressFill = document.getElementById('progressFill');
const timerElement = document.getElementById('timer');

// Timer
let startTime = Date.now();
let timerInterval;

function updateTimer() {
    const elapsed = Date.now() - startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Start timer
timerInterval = setInterval(updateTimer, 1000);

// Load steps configuration
async function loadSteps() {
    try {
        const response = await fetch('steps.json');
        steps = await response.json();
        totalPagesSpan.textContent = steps.length;
        loadStep(0);
    } catch (error) {
        pageContent.innerHTML = '<p class="error">Failed to load steps. Please refresh the page.</p>';
    }
}

// Load a specific step
async function loadStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= steps.length) return;

    try {
        pageContent.innerHTML = '<div class="loading-step"><div class="spinner"></div><p>Loading...</p></div>';

        const response = await fetch(steps[stepIndex].file);
        const html = await response.text();

        pageContent.innerHTML = html;
        currentPage = stepIndex;
        updateNavigation();

        // Scroll to top
        window.scrollTo(0, 0);

        // Reinitialize any interactive elements
        initializeInteractiveElements();
    } catch (error) {
        pageContent.innerHTML = '<p class="error">Failed to load step. Please try again.</p>';
    }
}

function navigate(direction) {
    const newPage = currentPage + direction;
    if (newPage >= 0 && newPage < steps.length) {
        loadStep(newPage);
    }
}

function updateNavigation() {
    // Update page counter
    currentPageSpan.textContent = currentPage + 1;

    // Update navigation buttons
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === steps.length - 1;

    // Update progress bar
    const progress = ((currentPage + 1) / steps.length) * 100;
    progressFill.style.width = progress + '%';
}

function initializeInteractiveElements() {
    // Initialize copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.onclick = function() { copyCode(this); };
    });

    // Initialize expandable code blocks
    document.querySelectorAll('.expand-btn').forEach(btn => {
        btn.onclick = function() { toggleCodeBlock(this); };
    });
}

function copyCode(button) {
    const codeBlock = button.nextElementSibling;
    const code = codeBlock.textContent;

    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied! ✓';
        button.classList.add('copied');

        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

function toggleCodeBlock(button) {
    const codeBlock = button.previousElementSibling;
    codeBlock.classList.toggle('collapsed');
    codeBlock.classList.toggle('expanded');

    if (codeBlock.classList.contains('expanded')) {
        button.textContent = 'Show Less ▲';
    } else {
        button.textContent = 'Show More ▼';
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && currentPage > 0) {
        navigate(-1);
    } else if (e.key === 'ArrowRight' && currentPage < steps.length - 1) {
        navigate(1);
    }
});

// Initialize
loadSteps();
