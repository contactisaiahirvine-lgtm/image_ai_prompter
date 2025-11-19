// DOM Elements
const form = document.getElementById('promptForm');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const outputPrompt = document.getElementById('outputPrompt');
const outputSection = document.getElementById('outputSection');
const copyFeedback = document.getElementById('copyFeedback');

// Form fields
const fields = {
    subject: document.getElementById('subject'),
    composition: document.getElementById('composition'),
    style: document.getElementById('style'),
    lighting: document.getElementById('lighting'),
    color: document.getElementById('color'),
    mood: document.getElementById('mood'),
    details: document.getElementById('details'),
    context: document.getElementById('context')
};

// Store the generated prompt
let generatedPrompt = '';

// Generate prompt from form data
function generatePrompt(formData) {
    const parts = [];

    if (formData.subject) {
        parts.push(`Subject: ${formData.subject}`);
    }

    if (formData.composition) {
        parts.push(`Composition: ${formData.composition}`);
    }

    if (formData.style) {
        parts.push(`Style: ${formData.style}`);
    }

    if (formData.lighting) {
        parts.push(`Lighting: ${formData.lighting}`);
    }

    if (formData.color) {
        parts.push(`Color: ${formData.color}`);
    }

    if (formData.mood) {
        parts.push(`Mood: ${formData.mood}`);
    }

    if (formData.details) {
        parts.push(`Details: ${formData.details}`);
    }

    if (formData.context) {
        parts.push(`Context: ${formData.context}`);
    }

    return parts.join('\n\n');
}

// Display the generated prompt
function displayPrompt(prompt) {
    if (prompt.trim() === '') {
        outputPrompt.innerHTML = '<p class="empty-state">Please fill in at least one field to generate a prompt.</p>';
        outputPrompt.classList.remove('has-content');
        generatedPrompt = '';
    } else {
        outputPrompt.textContent = prompt;
        outputPrompt.classList.add('has-content');
        generatedPrompt = prompt;
    }
}

// Copy to clipboard
async function copyToClipboard() {
    if (!generatedPrompt) {
        showCopyFeedback('No prompt to copy!', false);
        return;
    }

    try {
        await navigator.clipboard.writeText(generatedPrompt);
        showCopyFeedback('Copied to clipboard!', true);
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = generatedPrompt;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            showCopyFeedback('Copied to clipboard!', true);
        } catch (err) {
            showCopyFeedback('Failed to copy!', false);
        }

        document.body.removeChild(textArea);
    }
}

// Show copy feedback
function showCopyFeedback(message, success) {
    copyFeedback.textContent = message;
    copyFeedback.style.background = success ? '#10b981' : '#ef4444';
    copyFeedback.classList.add('show');

    setTimeout(() => {
        copyFeedback.classList.remove('show');
    }, 2000);
}

// Clear all form fields
function clearForm() {
    form.reset();
    outputPrompt.innerHTML = '<p class="empty-state">Fill in the form and click "Generate Prompt" to create your AI image prompt.</p>';
    outputPrompt.classList.remove('has-content');
    generatedPrompt = '';
}

// Form submit handler
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        subject: fields.subject.value.trim(),
        composition: fields.composition.value.trim(),
        style: fields.style.value.trim(),
        lighting: fields.lighting.value.trim(),
        color: fields.color.value.trim(),
        mood: fields.mood.value.trim(),
        details: fields.details.value.trim(),
        context: fields.context.value.trim()
    };

    const prompt = generatePrompt(formData);
    displayPrompt(prompt);

    // Scroll to output on mobile
    if (window.innerWidth <= 1024) {
        outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// Clear button handler
clearBtn.addEventListener('click', clearForm);

// Copy button handler
copyBtn.addEventListener('click', copyToClipboard);

// Auto-save to localStorage
function saveToLocalStorage() {
    const formData = {
        subject: fields.subject.value,
        composition: fields.composition.value,
        style: fields.style.value,
        lighting: fields.lighting.value,
        color: fields.color.value,
        mood: fields.mood.value,
        details: fields.details.value,
        context: fields.context.value
    };

    localStorage.setItem('aiPromptFormData', JSON.stringify(formData));
}

// Load from localStorage
function loadFromLocalStorage() {
    const savedData = localStorage.getItem('aiPromptFormData');

    if (savedData) {
        try {
            const formData = JSON.parse(savedData);

            Object.keys(formData).forEach(key => {
                if (fields[key]) {
                    fields[key].value = formData[key];
                }
            });
        } catch (err) {
            console.error('Error loading saved data:', err);
        }
    }
}

// Add input listeners for auto-save
Object.values(fields).forEach(field => {
    field.addEventListener('input', saveToLocalStorage);
});

// Load saved data on page load
window.addEventListener('DOMContentLoaded', loadFromLocalStorage);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to generate
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        form.dispatchEvent(new Event('submit'));
    }

    // Ctrl/Cmd + K to clear
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearForm();
    }

    // Ctrl/Cmd + C when focused on output to copy (handled by browser by default)
});
