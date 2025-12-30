# Prompt Enhancer - Chrome Extension

A Chrome extension that helps you create better prompts for AI interactions through templates, quality scoring, one-click improvements, and a reusable snippet library.

## Features

### 1. Prompt Templates
Choose from pre-built templates for common prompt patterns:
- **Instruction-Context-Examples-Output**: Standard structured prompt
- **Chain-of-Thought**: Request step-by-step reasoning
- **Role-Based**: Assign expert role to the AI
- **Few-Shot Learning**: Multiple input-output examples
- **Constrained Output**: Specify exact output format

### 2. Quality Analysis
Analyze your prompts with scoring based on:
- Clear objective/intent
- Specific constraints
- Examples provided
- Output format defined
- Context/background
- Specificity and detail
- Appropriate length

Get actionable suggestions for improvement!

### 3. One-Click Improvements
Quick enhancement buttons:
- **Add Specificity**: Insert requirements for specific details
- **Add Step-by-Step**: Request reasoning process
- **Define Output Format**: Specify response structure
- **Request Examples**: Ask for concrete examples
- **Add Constraints**: Define boundaries and requirements

### 4. Snippet Library
- Save frequently used prompts or prompt patterns
- Tag snippets for easy searching
- Search and filter your snippet collection
- Sync across devices with Chrome sync storage

## Installation

### Development Mode (Load Unpacked)

1. **Enable Developer Mode in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Toggle "Developer mode" in the top right corner

2. **Generate Icon Files:**

   The extension needs PNG icons. You have two options:

   **Option A: Use online converter**
   - Go to https://cloudconvert.com/svg-to-png
   - Upload `assets/icons/icon.svg`
   - Convert to PNG at these sizes: 16px, 48px, 128px
   - Save as `icon16.png`, `icon48.png`, `icon128.png` in `assets/icons/`

   **Option B: Use command line (requires ImageMagick)**
   ```bash
   cd assets/icons
   convert icon.svg -resize 16x16 icon16.png
   convert icon.svg -resize 48x48 icon48.png
   convert icon.svg -resize 128x128 icon128.png
   ```

3. **Load the Extension:**
   - Click "Load unpacked"
   - Navigate to the `prompt` directory
   - Select the folder
   - The extension should now appear in your extensions list

4. **Pin the Extension:**
   - Click the puzzle piece icon in Chrome's toolbar
   - Find "Prompt Enhancer"
   - Click the pin icon to keep it visible

## Usage

### Basic Workflow

1. **Click the extension icon** to open the popup
2. **Paste or type your prompt** in the input area
3. **Choose an action:**
   - Apply a template from the Templates tab
   - Use quick improvement buttons
   - Analyze quality with the Analyze tab
   - Load a saved snippet
4. **Copy the enhanced prompt** to use in your AI tool

### Saving Snippets

1. Create or enhance a prompt in the Editor tab
2. Click "Save as Snippet"
3. Enter a name and optional tags
4. Access your snippets from the Snippets tab

### Quality Analysis

1. Enter your prompt in the Editor tab
2. Switch to the Analyze tab
3. Click "Analyze Current Prompt"
4. Review your score, checklist, and suggestions
5. Return to Editor to make improvements

## Development

### Project Structure

```
prompt/
├── manifest.json           # Extension configuration
├── popup/
│   ├── popup.html         # Main UI
│   ├── popup.css          # Styling
│   └── popup.js           # UI controller
├── scripts/
│   ├── promptAnalyzer.js  # Quality scoring logic
│   ├── promptEnhancer.js  # Enhancement functions
│   ├── templates.js       # Template library
│   └── storage.js         # Chrome storage wrapper
├── assets/
│   └── icons/             # Extension icons
└── README.md
```

### Making Changes

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Prompt Enhancer card
4. Test your changes

### Storage Limits

- Chrome sync storage limit: 100KB total
- Each snippet counts toward this limit
- The extension will warn if storage is nearly full

## Packaging for Distribution

### Create a ZIP for Chrome Web Store

1. Ensure all PNG icons are generated
2. Remove any development files
3. Create a ZIP of the entire `prompt` directory:
   ```bash
   zip -r prompt-enhancer.zip prompt/
   ```
4. Upload to Chrome Web Store Developer Dashboard

### Publishing Checklist

- [ ] All icons are present (16px, 48px, 128px PNG)
- [ ] Version number updated in `manifest.json`
- [ ] Tested all features
- [ ] No console errors
- [ ] Storage sync working
- [ ] README is up to date

## Troubleshooting

### Extension won't load
- Make sure all PNG icons exist in `assets/icons/`
- Check the Chrome console for errors (`chrome://extensions/` > Details > Errors)

### Snippets not saving
- Check Chrome sync is enabled in your Chrome settings
- Verify you haven't exceeded the 100KB storage limit
- Check browser console for error messages

### Popup not showing
- Click the extension icon in the toolbar
- If icon not visible, click puzzle piece and pin the extension
- Reload the extension from `chrome://extensions/`

## Technologies Used

- Manifest V3 (latest Chrome extension format)
- Vanilla JavaScript (no frameworks)
- Chrome Storage Sync API
- Chrome Extension APIs

## Future Enhancements

Potential features for future versions:
- Export/import snippet collections
- Custom template creation
- Integration with popular AI platforms
- Prompt history
- Collaborative snippet sharing
- AI-powered prompt suggestions

## License

MIT License - feel free to modify and distribute

## Contributing

Contributions welcome! Some ideas:
- Add more templates
- Improve quality analysis algorithms
- Enhance UI/UX
- Add new enhancement types
- Improve documentation

## Support

Found a bug or have a feature request? Open an issue on GitHub!
