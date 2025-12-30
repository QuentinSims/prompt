// Prompt Quality Analyzer
// Analyzes prompts and provides scoring and suggestions

const PromptAnalyzer = {
  /**
   * Analyze a prompt and return quality metrics
   * @param {string} prompt - The prompt to analyze
   * @returns {Object} Analysis results with score, checklist, and suggestions
   */
  analyze(prompt) {
    if (!prompt || prompt.trim().length === 0) {
      return {
        score: 0,
        checklist: [],
        suggestions: ['Add content to your prompt to get an analysis']
      };
    }

    const checks = this.runChecks(prompt);
    const score = this.calculateScore(checks);
    const suggestions = this.generateSuggestions(checks, prompt);

    return {
      score,
      checklist: this.formatChecklist(checks),
      suggestions
    };
  },

  /**
   * Run all quality checks on the prompt
   */
  runChecks(prompt) {
    return {
      hasIntent: this.checkIntent(prompt),
      hasConstraints: this.checkConstraints(prompt),
      hasExamples: this.checkExamples(prompt),
      hasOutputFormat: this.checkOutputFormat(prompt),
      appropriateLength: this.checkLength(prompt),
      hasContext: this.checkContext(prompt),
      isSpecific: this.checkSpecificity(prompt)
    };
  },

  /**
   * Check if prompt has clear objective/intent
   */
  checkIntent(prompt) {
    const intentKeywords = [
      'create', 'generate', 'write', 'explain', 'analyze', 'summarize',
      'translate', 'convert', 'build', 'design', 'help me', 'can you',
      'please', 'i need', 'i want'
    ];

    const lowerPrompt = prompt.toLowerCase();
    return intentKeywords.some(keyword => lowerPrompt.includes(keyword));
  },

  /**
   * Check if prompt includes constraints or requirements
   */
  checkConstraints(prompt) {
    const constraintKeywords = [
      'must', 'should', 'do not', 'don\'t', 'avoid', 'ensure',
      'make sure', 'requirements:', 'constraints:', 'rules:',
      'within', 'limit', 'maximum', 'minimum'
    ];

    const lowerPrompt = prompt.toLowerCase();
    return constraintKeywords.some(keyword => lowerPrompt.includes(keyword));
  },

  /**
   * Check if prompt provides examples
   */
  checkExamples(prompt) {
    const exampleKeywords = [
      'example:', 'for example', 'e.g.', 'such as', 'like:',
      'input:', 'output:', 'sample:', 'instance:'
    ];

    const lowerPrompt = prompt.toLowerCase();
    return exampleKeywords.some(keyword => lowerPrompt.includes(keyword));
  },

  /**
   * Check if prompt specifies output format
   */
  checkOutputFormat(prompt) {
    const formatKeywords = [
      'format:', 'json', 'xml', 'csv', 'markdown', 'html',
      'bullet points', 'numbered list', 'table', 'step by step',
      'structure:', 'organize', 'format the'
    ];

    const lowerPrompt = prompt.toLowerCase();
    return formatKeywords.some(keyword => lowerPrompt.includes(keyword));
  },

  /**
   * Check if prompt length is appropriate
   */
  checkLength(prompt) {
    const wordCount = prompt.trim().split(/\s+/).length;
    // Good range: 10-500 words
    return wordCount >= 10 && wordCount <= 500;
  },

  /**
   * Check if prompt provides context
   */
  checkContext(prompt) {
    const contextKeywords = [
      'context:', 'background:', 'about:', 'currently',
      'i am', 'i have', 'my', 'the project', 'working on'
    ];

    const lowerPrompt = prompt.toLowerCase();
    const hasKeywords = contextKeywords.some(keyword => lowerPrompt.includes(keyword));
    const hasMultipleSentences = (prompt.match(/[.!?]/g) || []).length > 1;

    return hasKeywords || hasMultipleSentences;
  },

  /**
   * Check if prompt is specific (not too vague)
   */
  checkSpecificity(prompt) {
    const vaguePhrases = [
      'something', 'anything', 'some kind of', 'sort of',
      'maybe', 'whatever', 'etc', 'and stuff'
    ];

    const lowerPrompt = prompt.toLowerCase();
    const hasVaguePhrases = vaguePhrases.some(phrase => lowerPrompt.includes(phrase));
    const wordCount = prompt.trim().split(/\s+/).length;

    // Specific prompts have decent length and avoid vague language
    return wordCount >= 15 && !hasVaguePhrases;
  },

  /**
   * Calculate overall score from checks
   */
  calculateScore(checks) {
    const weights = {
      hasIntent: 20,
      hasConstraints: 15,
      hasExamples: 15,
      hasOutputFormat: 15,
      appropriateLength: 10,
      hasContext: 15,
      isSpecific: 10
    };

    let score = 0;
    for (const [check, passed] of Object.entries(checks)) {
      if (passed) {
        score += weights[check] || 0;
      }
    }

    return Math.round(score);
  },

  /**
   * Format checklist for display
   */
  formatChecklist(checks) {
    return [
      {
        label: 'Has clear objective/intent',
        status: checks.hasIntent ? 'pass' : 'fail',
        passed: checks.hasIntent
      },
      {
        label: 'Includes specific constraints',
        status: checks.hasConstraints ? 'pass' : 'warning',
        passed: checks.hasConstraints
      },
      {
        label: 'Provides examples',
        status: checks.hasExamples ? 'pass' : 'warning',
        passed: checks.hasExamples
      },
      {
        label: 'Defines output format',
        status: checks.hasOutputFormat ? 'pass' : 'warning',
        passed: checks.hasOutputFormat
      },
      {
        label: 'Provides context/background',
        status: checks.hasContext ? 'pass' : 'warning',
        passed: checks.hasContext
      },
      {
        label: 'Is specific and detailed',
        status: checks.isSpecific ? 'pass' : 'fail',
        passed: checks.isSpecific
      },
      {
        label: 'Appropriate length',
        status: checks.appropriateLength ? 'pass' : 'warning',
        passed: checks.appropriateLength
      }
    ];
  },

  /**
   * Generate improvement suggestions
   */
  generateSuggestions(checks, prompt) {
    const suggestions = [];

    if (!checks.hasIntent) {
      suggestions.push('Start with a clear action verb (create, explain, analyze, etc.)');
    }

    if (!checks.hasConstraints) {
      suggestions.push('Add specific requirements or constraints (e.g., "must include X", "limit to Y words")');
    }

    if (!checks.hasExamples) {
      suggestions.push('Include examples of desired input/output to clarify expectations');
    }

    if (!checks.hasOutputFormat) {
      suggestions.push('Specify the desired output format (JSON, bullet points, step-by-step, etc.)');
    }

    if (!checks.hasContext) {
      suggestions.push('Provide background context to help the AI understand your situation');
    }

    if (!checks.isSpecific) {
      suggestions.push('Be more specific - avoid vague words like "something", "maybe", "etc."');
    }

    if (!checks.appropriateLength) {
      const wordCount = prompt.trim().split(/\s+/).length;
      if (wordCount < 10) {
        suggestions.push('Add more detail - your prompt is quite short');
      } else {
        suggestions.push('Consider simplifying - very long prompts can be less effective');
      }
    }

    if (suggestions.length === 0) {
      suggestions.push('Great job! Your prompt looks well-structured');
    }

    return suggestions;
  }
};
