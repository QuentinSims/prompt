// Prompt Enhancer
// One-click improvements for prompts

const PromptEnhancer = {
  /**
   * Add specificity to the prompt
   */
  addSpecificity(prompt) {
    if (!prompt || prompt.trim().length === 0) {
      return 'Please provide a prompt first.';
    }

    const enhancement = `

--- SPECIFICITY REQUIREMENTS ---
Please be specific about:
- The exact format or structure you want
- Any specific details, numbers, or measurements
- Particular aspects to focus on or emphasize
- What success looks like for this task`;

    return prompt + enhancement;
  },

  /**
   * Add step-by-step reasoning request
   */
  addStepByStep(prompt) {
    if (!prompt || prompt.trim().length === 0) {
      return 'Please provide a prompt first.';
    }

    const enhancement = `

--- REASONING APPROACH ---
Think through this step-by-step:
1. First, break down the problem
2. Consider each component carefully
3. Explain your reasoning at each step
4. Arrive at a well-reasoned conclusion

Show your work and thought process.`;

    return prompt + enhancement;
  },

  /**
   * Add output format definition
   */
  addOutputFormat(prompt) {
    if (!prompt || prompt.trim().length === 0) {
      return 'Please provide a prompt first.';
    }

    const enhancement = `

--- OUTPUT FORMAT ---
Format your response as follows:

Structure:
- Use clear headings and sections
- Organize information logically
- Include relevant examples

Style:
- Be concise but comprehensive
- Use bullet points for lists
- Highlight key takeaways

Provide the final output in a well-formatted, easy-to-read structure.`;

    return prompt + enhancement;
  },

  /**
   * Request examples in the prompt
   */
  addExamples(prompt) {
    if (!prompt || prompt.trim().length === 0) {
      return 'Please provide a prompt first.';
    }

    const enhancement = `

--- EXAMPLES REQUIRED ---
Please include:

1. Concrete examples demonstrating your points
2. Real-world scenarios or use cases
3. Sample inputs and expected outputs
4. Before/after comparisons where applicable

Examples help ensure clarity and accuracy.`;

    return prompt + enhancement;
  },

  /**
   * Add constraints and boundaries
   */
  addConstraints(prompt) {
    if (!prompt || prompt.trim().length === 0) {
      return 'Please provide a prompt first.';
    }

    const enhancement = `

--- CONSTRAINTS ---
Important requirements:
- Do NOT include information that is speculative or uncertain
- DO focus on verified, accurate information
- Keep the response within reasonable length
- Ensure all suggestions are practical and actionable
- Maintain a professional and clear tone`;

    return prompt + enhancement;
  },

  /**
   * Apply an enhancement based on action type
   * @param {string} action - The enhancement action
   * @param {string} prompt - The prompt to enhance
   * @returns {string} Enhanced prompt
   */
  enhance(action, prompt) {
    const enhancers = {
      'add-specificity': this.addSpecificity,
      'add-steps': this.addStepByStep,
      'add-format': this.addOutputFormat,
      'add-examples': this.addExamples,
      'add-constraints': this.addConstraints
    };

    const enhancer = enhancers[action];
    if (!enhancer) {
      console.error(`Unknown enhancement action: ${action}`);
      return prompt;
    }

    return enhancer.call(this, prompt);
  },

  /**
   * Get all available enhancement actions
   * @returns {Array} List of enhancement actions
   */
  getAvailableEnhancements() {
    return [
      { id: 'add-specificity', name: 'Add Specificity', description: 'Add requirements for specific details' },
      { id: 'add-steps', name: 'Add Step-by-Step', description: 'Request step-by-step reasoning' },
      { id: 'add-format', name: 'Define Output Format', description: 'Specify how to format the response' },
      { id: 'add-examples', name: 'Request Examples', description: 'Ask for concrete examples' },
      { id: 'add-constraints', name: 'Add Constraints', description: 'Define boundaries and requirements' }
    ];
  }
};
