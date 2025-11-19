# 🎨 AI Image Prompt Generator

A beautiful, intuitive web application for creating detailed and structured prompts for AI image generation tools like Midjourney, DALL-E, Stable Diffusion, and more.

## Features

- **8-Element Structured Prompting**: Based on best practices for AI image generation
- **Clean, Modern Interface**: Dark-themed UI with smooth animations
- **Real-time Generation**: Instant prompt creation as you fill in the form
- **Copy to Clipboard**: One-click copying of generated prompts
- **Auto-save**: Your work is automatically saved in your browser
- **Keyboard Shortcuts**: Speed up your workflow with handy shortcuts
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no frameworks required

## The 8-Element Prompting Structure

### 1. **Subject**
Describe the main subject clearly including:
- Physical appearance
- Clothing and accessories
- Pose and positioning
- Facial expression

### 2. **Composition**
Specify the visual arrangement:
- Camera angle (eye-level, bird's eye, worm's eye)
- Framing (close-up, medium shot, wide shot)
- Rule of thirds, centered, etc.
- Foreground/background relationships

### 3. **Style**
Define the artistic style:
- Realistic, photorealistic, hyperrealistic
- Cartoon, anime, comic book
- Digital painting, oil painting, watercolor
- Specific art movements (impressionism, cyberpunk, etc.)

### 4. **Lighting**
State the lighting conditions:
- Time of day (golden hour, midday, twilight)
- Direction (side lighting, back lighting, front lighting)
- Quality (soft, harsh, dramatic)
- Special effects (rim light, god rays)

### 5. **Color**
Describe the color palette:
- Warm or cool tones
- Specific colors
- Monochrome, duotone
- Color harmony (complementary, analogous)

### 6. **Mood**
Convey the emotional atmosphere:
- Peaceful, energetic, mysterious
- Whimsical, dramatic, serene
- Tense, joyful, melancholic

### 7. **Details**
Highlight specific elements:
- Unique features to include
- Important details not to miss
- Elements to avoid

### 8. **Context**
Provide environmental context:
- Setting and location
- Time period or era
- Environmental conditions
- Background story or narrative

## Usage

### Getting Started

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No installation or server required

2. **Fill in the Form**
   - Enter details for each of the 8 elements
   - You can fill in as many or as few fields as needed
   - Helpful hints are provided for each field

3. **Generate Your Prompt**
   - Click the "Generate Prompt" button
   - Or use the keyboard shortcut: `Ctrl/Cmd + Enter`

4. **Copy and Use**
   - Click "Copy to Clipboard" to copy your generated prompt
   - Paste it into your favorite AI image generation tool

### Keyboard Shortcuts

- `Ctrl/Cmd + Enter` - Generate prompt
- `Ctrl/Cmd + K` - Clear all fields

### Tips for Best Results

1. **Be Specific**: The more detailed your descriptions, the better the AI can understand your vision
2. **Use Descriptive Language**: Instead of "blue", try "deep cobalt blue" or "soft sky blue"
3. **Layer Your Details**: Combine multiple elements for richer results
4. **Experiment**: Try different combinations of styles, lighting, and moods
5. **Save Examples**: The app auto-saves your inputs, so you can build a library of prompts

## Examples

### Example 1: Fantasy Portrait
```
Subject: A wise elderly wizard with a long silver beard, wearing deep purple robes embroidered with golden stars, holding an ancient wooden staff, contemplative expression

Composition: Medium close-up shot, rule of thirds with subject positioned left, magical library with floating books in background

Style: Digital painting with painterly brushstrokes, fantasy art style inspired by classical RPG artwork

Lighting: Warm candlelight from below creating dramatic shadows, soft magical glow emanating from the staff

Color: Rich purples and golds, warm amber tones, touches of mystical blue from magical effects

Mood: Mysterious and wise, ancient knowledge, contemplative atmosphere

Details: Include: ornate rings on fingers, glowing runes on staff, dust particles in the air. Avoid: modern elements, harsh lighting

Context: Ancient wizard's tower at midnight, surrounded by centuries of collected magical knowledge
```

### Example 2: Sci-Fi Scene
```
Subject: A lone astronaut in a sleek white spacesuit, standing on rocky terrain, visor reflecting alien landscape

Composition: Wide shot with astronaut in foreground right following rule of thirds, vast alien landscape stretching to horizon

Style: Photorealistic, cinematic, inspired by sci-fi films like Interstellar

Lighting: Harsh sunlight from dual suns creating double shadows, backlit with atmospheric rim light

Color: Cool color palette with blues and teals, warm orange accents from the suns, high contrast

Mood: Isolated yet awe-inspiring, sense of wonder and discovery, contemplative

Details: Include: dust on spacesuit, visible equipment details, alien rock formations, distant planets in sky. Avoid: Earth-like vegetation

Context: First human on an alien planet, distant future, alien world with two suns and ringed planet visible in the sky
```

## Technical Details

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

### Technologies Used
- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (ES6+)
- localStorage API for data persistence
- Clipboard API for copy functionality

## Customization

### Changing the Theme
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;
    --primary-hover: #4f46e5;
    --background: #0f172a;
    /* ... other variables */
}
```

### Adding More Fields
1. Add the HTML input in `index.html`
2. Add the field reference in `script.js` under the `fields` object
3. Update the `generatePrompt()` function to include the new field

## Contributing

Feel free to fork this project and customize it for your needs. Some ideas for enhancements:
- Template presets for common image types
- Export/import prompt collections
- Share prompts via URL
- Integration with AI image generation APIs
- Prompt history and favorites

## License

This project is open source and available for personal and commercial use.

## Acknowledgments

Built with the 8-Element Prompting Structure for optimal AI image generation results. This structure helps create comprehensive prompts that give AI image generators clear, detailed instructions.

---

**Happy Prompting! 🎨✨**
