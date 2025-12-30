// Popup UI Controller
// Main JavaScript for the extension popup

document.addEventListener('DOMContentLoaded', () => {
  const app = new PopupApp();
  app.init();
});

class PopupApp {
  constructor() {
    // DOM Elements
    this.promptInput = document.getElementById('prompt-input');
    this.enhancedOutput = document.getElementById('enhanced-output');
    this.copyBtn = document.getElementById('copy-btn');
    this.applyBtn = document.getElementById('apply-btn');
    this.saveSnippetBtn = document.getElementById('save-snippet-btn');
    this.analyzeBtn = document.getElementById('analyze-btn');
    this.snippetsList = document.getElementById('snippets-list');
    this.snippetSearch = document.getElementById('snippet-search');

    // Modal
    this.saveSnippetModal = document.getElementById('save-snippet-modal');
    this.snippetNameInput = document.getElementById('snippet-name');
    this.snippetTagsInput = document.getElementById('snippet-tags');
    this.saveConfirmBtn = document.getElementById('save-confirm-btn');
    this.saveCancelBtn = document.getElementById('save-cancel-btn');

    // State
    this.currentEnhancedPrompt = '';
  }

  init() {
    this.setupTabs();
    this.setupImprovementButtons();
    this.setupActionButtons();
    this.setupTemplates();
    this.setupAnalyzer();
    this.setupSnippets();
    this.setupModal();
  }

  // Tab Navigation
  setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');

        // Update active states
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');

        // Load snippets when switching to snippets tab
        if (tabName === 'snippets') {
          this.loadSnippets();
        }
      });
    });
  }

  // Improvement Buttons
  setupImprovementButtons() {
    const improveButtons = document.querySelectorAll('.improve-btn');

    improveButtons.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('data-action');
        this.applyImprovement(action);
      });
    });
  }

  applyImprovement(action) {
    const currentPrompt = this.promptInput.value;
    const enhanced = PromptEnhancer.enhance(action, currentPrompt);

    this.currentEnhancedPrompt = enhanced;
    this.enhancedOutput.value = enhanced;
  }

  // Action Buttons
  setupActionButtons() {
    this.copyBtn.addEventListener('click', () => this.copyEnhancedPrompt());
    this.applyBtn.addEventListener('click', () => this.applyEnhancedPrompt());
    this.saveSnippetBtn.addEventListener('click', () => this.showSaveSnippetModal());
  }

  copyEnhancedPrompt() {
    const text = this.enhancedOutput.value;
    if (!text) {
      alert('No enhanced prompt to copy');
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      this.showFeedback(this.copyBtn, 'Copied!');
    }).catch(err => {
      console.error('Failed to copy:', err);
      alert('Failed to copy to clipboard');
    });
  }

  applyEnhancedPrompt() {
    const enhanced = this.enhancedOutput.value;
    if (!enhanced) {
      alert('No enhanced prompt to apply');
      return;
    }

    this.promptInput.value = enhanced;
    this.enhancedOutput.value = '';
    this.currentEnhancedPrompt = '';
    this.showFeedback(this.applyBtn, 'Applied!');
  }

  showFeedback(button, message) {
    const originalText = button.textContent;
    button.textContent = message;
    setTimeout(() => {
      button.textContent = originalText;
    }, 1500);
  }

  // Templates
  setupTemplates() {
    const templateCards = document.querySelectorAll('.template-card');

    templateCards.forEach(card => {
      card.addEventListener('click', () => {
        const templateId = card.getAttribute('data-template');
        this.applyTemplate(templateId);
      });
    });
  }

  applyTemplate(templateId) {
    const currentContent = this.promptInput.value;
    const templateContent = PromptTemplates.apply(templateId);

    // If there's existing content, ask user what to do
    if (currentContent && currentContent.trim().length > 0) {
      const merge = confirm('You have existing content. Click OK to merge with template, or Cancel to replace.');
      if (merge) {
        this.promptInput.value = PromptTemplates.mergeWithContent(templateId, currentContent);
      } else {
        this.promptInput.value = templateContent;
      }
    } else {
      this.promptInput.value = templateContent;
    }

    // Switch back to editor tab
    document.querySelector('[data-tab="editor"]').click();
  }

  // Analyzer
  setupAnalyzer() {
    this.analyzeBtn.addEventListener('click', () => this.analyzePrompt());
  }

  analyzePrompt() {
    const prompt = this.promptInput.value;
    const analysis = PromptAnalyzer.analyze(prompt);

    this.displayAnalysis(analysis);
  }

  displayAnalysis(analysis) {
    const resultsDiv = document.getElementById('analysis-results');
    const scoreValue = document.getElementById('score-value');
    const scoreCircle = document.querySelector('.score-circle');
    const checklistItems = document.getElementById('checklist-items');
    const suggestionItems = document.getElementById('suggestion-items');

    // Show results
    resultsDiv.style.display = 'block';

    // Update score
    scoreValue.textContent = analysis.score;

    // Update score circle color
    scoreCircle.classList.remove('excellent', 'good', 'poor');
    if (analysis.score >= 80) {
      scoreCircle.classList.add('excellent');
    } else if (analysis.score >= 50) {
      scoreCircle.classList.add('good');
    } else {
      scoreCircle.classList.add('poor');
    }

    // Update checklist
    checklistItems.innerHTML = '';
    analysis.checklist.forEach(item => {
      const li = document.createElement('li');
      li.className = item.status;
      li.textContent = item.label;
      checklistItems.appendChild(li);
    });

    // Update suggestions
    suggestionItems.innerHTML = '';
    analysis.suggestions.forEach(suggestion => {
      const li = document.createElement('li');
      li.textContent = suggestion;
      suggestionItems.appendChild(li);
    });
  }

  // Snippets
  setupSnippets() {
    this.snippetSearch.addEventListener('input', (e) => {
      this.loadSnippets(e.target.value);
    });
  }

  async loadSnippets(searchQuery = '') {
    let snippets;

    if (searchQuery && searchQuery.trim().length > 0) {
      snippets = await StorageManager.searchSnippets(searchQuery);
    } else {
      snippets = await StorageManager.getSnippets();
    }

    this.displaySnippets(snippets);
  }

  displaySnippets(snippets) {
    if (snippets.length === 0) {
      this.snippetsList.innerHTML = '<p class="empty-state">No snippets found</p>';
      return;
    }

    this.snippetsList.innerHTML = '';

    snippets.forEach(snippet => {
      const snippetItem = this.createSnippetElement(snippet);
      this.snippetsList.appendChild(snippetItem);
    });
  }

  createSnippetElement(snippet) {
    const div = document.createElement('div');
    div.className = 'snippet-item';

    div.innerHTML = `
      <div class="snippet-header">
        <span class="snippet-name">${this.escapeHtml(snippet.name)}</span>
        <button class="snippet-delete" data-id="${snippet.id}">×</button>
      </div>
      <div class="snippet-content">${this.escapeHtml(snippet.content)}</div>
      <div class="snippet-tags">
        ${snippet.tags.map(tag => `<span class="snippet-tag">${this.escapeHtml(tag)}</span>`).join('')}
      </div>
    `;

    // Click to insert
    div.addEventListener('click', (e) => {
      if (!e.target.classList.contains('snippet-delete')) {
        this.insertSnippet(snippet);
      }
    });

    // Delete button
    const deleteBtn = div.querySelector('.snippet-delete');
    deleteBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (confirm(`Delete snippet "${snippet.name}"?`)) {
        await StorageManager.deleteSnippet(snippet.id);
        this.loadSnippets();
      }
    });

    return div;
  }

  insertSnippet(snippet) {
    const currentContent = this.promptInput.value;

    if (currentContent && currentContent.trim().length > 0) {
      const append = confirm('Append snippet to existing content? Click Cancel to replace.');
      if (append) {
        this.promptInput.value = currentContent + '\n\n' + snippet.content;
      } else {
        this.promptInput.value = snippet.content;
      }
    } else {
      this.promptInput.value = snippet.content;
    }

    // Switch to editor tab
    document.querySelector('[data-tab="editor"]').click();
  }

  // Modal
  setupModal() {
    this.saveConfirmBtn.addEventListener('click', () => this.saveSnippet());
    this.saveCancelBtn.addEventListener('click', () => this.hideSaveSnippetModal());

    // Close on backdrop click
    this.saveSnippetModal.addEventListener('click', (e) => {
      if (e.target === this.saveSnippetModal) {
        this.hideSaveSnippetModal();
      }
    });
  }

  showSaveSnippetModal() {
    const content = this.enhancedOutput.value || this.promptInput.value;

    if (!content || content.trim().length === 0) {
      alert('No content to save as snippet');
      return;
    }

    this.snippetNameInput.value = '';
    this.snippetTagsInput.value = '';
    this.saveSnippetModal.classList.add('active');
    this.snippetNameInput.focus();
  }

  hideSaveSnippetModal() {
    this.saveSnippetModal.classList.remove('active');
  }

  async saveSnippet() {
    const name = this.snippetNameInput.value.trim();
    const tags = this.snippetTagsInput.value.trim();
    const content = this.enhancedOutput.value || this.promptInput.value;

    if (!name) {
      alert('Please enter a snippet name');
      return;
    }

    try {
      await StorageManager.saveSnippet(name, content, tags);
      this.hideSaveSnippetModal();
      alert('Snippet saved successfully!');
    } catch (error) {
      console.error('Failed to save snippet:', error);
      alert('Failed to save snippet. You may have exceeded storage limits.');
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
