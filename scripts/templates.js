// Prompt Templates Library
// Pre-built templates for common prompt patterns

const PromptTemplates = {
  templates: {
    structured: {
      name: 'Instruction-Context-Examples-Output',
      description: 'Standard structured prompt with all key elements',
      content: `[INSTRUCTION]
{Clearly state what you want the AI to do}

[CONTEXT]
{Provide relevant background information}

[EXAMPLES]
Example 1:
Input: {example input}
Output: {example output}

Example 2:
Input: {example input}
Output: {example output}

[OUTPUT FORMAT]
{Specify how you want the response formatted}

[CONSTRAINTS]
- {constraint 1}
- {constraint 2}
- {constraint 3}`
    },

    'chain-of-thought': {
      name: 'Chain-of-Thought',
      description: 'Request step-by-step reasoning',
      content: `Task: {Describe your task clearly}

Please solve this step-by-step:
1. First, {what to analyze first}
2. Then, {what to consider next}
3. Finally, {what to conclude}

Think through each step carefully and explain your reasoning.

Output your final answer in this format:
{desired format}`
    },

    'role-based': {
      name: 'Role-Based',
      description: 'Assign expert role to the AI',
      content: `You are an expert {profession/role} with deep knowledge of {domain}.

Your task is to {specific task}.

Background:
{relevant context about the situation}

Requirements:
- {requirement 1}
- {requirement 2}
- {requirement 3}

Please provide {what you want} in a way that demonstrates your expertise in {domain}.`
    },

    'few-shot': {
      name: 'Few-Shot Learning',
      description: 'Multiple input-output examples',
      content: `Task: {Describe the pattern you want the AI to learn}

Here are several examples:

Example 1:
Input: {input 1}
Output: {output 1}

Example 2:
Input: {input 2}
Output: {output 2}

Example 3:
Input: {input 3}
Output: {output 3}

Now apply the same pattern to:
Input: {your actual input}
Output: `
    },

    constrained: {
      name: 'Constrained Output',
      description: 'Specify exact output format (JSON, CSV, etc.)',
      content: `Task: {What you want generated}

Context: {Background information}

Output Requirements:
- Format: {JSON/CSV/Markdown/HTML/etc.}
- Structure: {Describe the exact structure}
- Field names: {List required fields}

Constraints:
- {Any limits or rules}
- {What to exclude}

Example output format:
{Show an example of the exact format you want}

Generate the output following this format exactly.`
    }
  },

  /**
   * Get a template by ID
   * @param {string} templateId - The template identifier
   * @returns {Object} Template object
   */
  getTemplate(templateId) {
    return this.templates[templateId] || null;
  },

  /**
   * Get all template IDs
   * @returns {Array<string>} List of template IDs
   */
  getTemplateIds() {
    return Object.keys(this.templates);
  },

  /**
   * Get all templates
   * @returns {Object} All templates
   */
  getAllTemplates() {
    return this.templates;
  },

  /**
   * Apply a template (returns the template content)
   * @param {string} templateId - The template identifier
   * @returns {string} Template content
   */
  apply(templateId) {
    const template = this.getTemplate(templateId);
    return template ? template.content : '';
  },

  /**
   * Merge template with existing content
   * @param {string} templateId - The template identifier
   * @param {string} existingContent - Existing prompt content
   * @returns {string} Merged content
   */
  mergeWithContent(templateId, existingContent) {
    const template = this.getTemplate(templateId);
    if (!template) return existingContent;

    // If there's existing content, try to intelligently merge
    if (existingContent && existingContent.trim().length > 0) {
      return `${template.content}\n\n--- Your existing content ---\n${existingContent}`;
    }

    return template.content;
  }
};
