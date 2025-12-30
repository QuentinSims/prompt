// Chrome Storage Wrapper
// Manages snippet storage using chrome.storage.sync

const StorageManager = {
  STORAGE_KEY: 'prompt_snippets',

  /**
   * Get all snippets from storage
   * @returns {Promise<Array>} List of snippets
   */
  async getSnippets() {
    return new Promise((resolve) => {
      chrome.storage.sync.get([this.STORAGE_KEY], (result) => {
        resolve(result[this.STORAGE_KEY] || []);
      });
    });
  },

  /**
   * Save a new snippet
   * @param {string} name - Snippet name
   * @param {string} content - Snippet content
   * @param {string} tags - Comma-separated tags
   * @returns {Promise<Object>} The saved snippet
   */
  async saveSnippet(name, content, tags = '') {
    const snippets = await this.getSnippets();

    const newSnippet = {
      id: this.generateId(),
      name: name.trim(),
      content: content.trim(),
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
      createdAt: new Date().toISOString()
    };

    snippets.push(newSnippet);

    return new Promise((resolve, reject) => {
      chrome.storage.sync.set({ [this.STORAGE_KEY]: snippets }, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(newSnippet);
        }
      });
    });
  },

  /**
   * Delete a snippet by ID
   * @param {string} snippetId - The snippet ID to delete
   * @returns {Promise<void>}
   */
  async deleteSnippet(snippetId) {
    const snippets = await this.getSnippets();
    const filtered = snippets.filter(snippet => snippet.id !== snippetId);

    return new Promise((resolve, reject) => {
      chrome.storage.sync.set({ [this.STORAGE_KEY]: filtered }, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve();
        }
      });
    });
  },

  /**
   * Search snippets by name or tag
   * @param {string} query - Search query
   * @returns {Promise<Array>} Filtered snippets
   */
  async searchSnippets(query) {
    const snippets = await this.getSnippets();

    if (!query || query.trim().length === 0) {
      return snippets;
    }

    const lowerQuery = query.toLowerCase().trim();

    return snippets.filter(snippet => {
      const nameMatch = snippet.name.toLowerCase().includes(lowerQuery);
      const contentMatch = snippet.content.toLowerCase().includes(lowerQuery);
      const tagMatch = snippet.tags.some(tag => tag.toLowerCase().includes(lowerQuery));

      return nameMatch || contentMatch || tagMatch;
    });
  },

  /**
   * Get a snippet by ID
   * @param {string} snippetId - The snippet ID
   * @returns {Promise<Object|null>} The snippet or null
   */
  async getSnippet(snippetId) {
    const snippets = await this.getSnippets();
    return snippets.find(snippet => snippet.id === snippetId) || null;
  },

  /**
   * Update an existing snippet
   * @param {string} snippetId - The snippet ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} Updated snippet
   */
  async updateSnippet(snippetId, updates) {
    const snippets = await this.getSnippets();
    const index = snippets.findIndex(snippet => snippet.id === snippetId);

    if (index === -1) {
      throw new Error('Snippet not found');
    }

    snippets[index] = {
      ...snippets[index],
      ...updates,
      id: snippetId, // Preserve ID
      createdAt: snippets[index].createdAt // Preserve creation date
    };

    return new Promise((resolve, reject) => {
      chrome.storage.sync.set({ [this.STORAGE_KEY]: snippets }, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(snippets[index]);
        }
      });
    });
  },

  /**
   * Clear all snippets
   * @returns {Promise<void>}
   */
  async clearAllSnippets() {
    return new Promise((resolve, reject) => {
      chrome.storage.sync.set({ [this.STORAGE_KEY]: [] }, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve();
        }
      });
    });
  },

  /**
   * Generate a unique ID for snippets
   * @returns {string} Unique ID
   */
  generateId() {
    return `snippet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },

  /**
   * Get storage usage info
   * @returns {Promise<Object>} Storage usage stats
   */
  async getStorageInfo() {
    return new Promise((resolve) => {
      chrome.storage.sync.getBytesInUse(null, (bytesInUse) => {
        resolve({
          bytesInUse,
          maxBytes: chrome.storage.sync.QUOTA_BYTES,
          percentUsed: (bytesInUse / chrome.storage.sync.QUOTA_BYTES) * 100
        });
      });
    });
  }
};
