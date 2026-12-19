<p align="center">
  <img src="public/logo.png" alt="AI Icon Generator Logo" width="128">
</p>

<p align="center">
  <b>Professional AI-powered icon generator built with OpenAI gpt-image-1</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-blue" alt="License">
  <a href="https://deepwiki.com/samzong/ai-icon-generator"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
</p>

# AI Icon Generator

A professional AI icon generation tool powered by OpenAI gpt-image-1, providing high-quality custom icon generation services for designers, developers, and creators.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsamzong%2Fai-icon-generator&env=OPENAI_API_KEY,OPENAI_API_BASE_URL,NODE_VERSION&envDescription=API%20密钥和端点配置&envLink=https%3A%2F%2Fgithub.com%2Fsamzong%2Fai-icon-generator%23%E9%85%8D%E7%BD%AE%E7%8E%AF%E5%A2%83%E5%8F%98%E9%87%8F&project-name=ai-icon-generator&repository-name=ai-icon-generator&demo-title=AI%20Icon%20Generator&demo-description=基于%20OpenAI%20DALL-E%203%20的专业图标生成工具&demo-url=https%3A%2F%2Fai-icon-generator.vercel.app&demo-image=https%3A%2F%2Fraw.githubusercontent.com%2Fsamzong%2Fai-icon-generator%2Fmain%2Fpublic%2Fdemo.png)

[🚀 Try it Online](https://ai-icon-generator-fawn.vercel.app)

## Key Features

### AI-Powered Icon Generation

- **gpt-image-1 Technology**: Leverages OpenAI's advanced image generation model
- **Natural Language Input**: Simply describe your icon in plain text
- **High-Quality Output**: Generate crisp, detailed icons suitable for any application
- **Creative Intelligence**: AI understands context and design principles

### Versatile Style Options

- **Multiple Preset Styles**: Flat, 3D, outlined, gradient, and more
- **Custom Style Control**: Fine-tune appearance through descriptive prompts
- **Consistent Design**: Maintain visual coherence across icon sets
- **Brand Alignment**: Generate icons that match your brand aesthetic

### Multiple Export Formats

- **PNG**: Perfect for web and app usage with transparency support
- **ICO**: Windows application icons with multi-resolution support
- **ICNS**: macOS application icons optimized for Apple platforms
- **JPEG**: Universal format for documents and presentations

### International Support

- **Bilingual Interface**: Full English and Chinese language support
- **Smart Language Detection**: Automatically adapts to user preferences
- **Localized Content**: All interface elements properly translated

### Modern User Experience

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Theme**: Toggle between themes for comfortable viewing
- **Intuitive Interface**: Clean, user-friendly design requiring no learning curve
- **Real-time Preview**: See your icons as they're generated

### ⚡ Enhanced Productivity

- **Fast Generation**: Optimized API calls for quick results
- **Generation History**: Automatically saves your creations for easy access
- **Smart Caching**: Prevents duplicate generations to save time and resources
- **Batch Processing**: Generate multiple related icons efficiently

## Perfect for Various Use Cases

### 👨‍💻 Developers

- **App Icons**: Generate professional icons for mobile and desktop applications
- **Website Icons**: Create favicons, feature icons, and UI elements
- **Prototype Design**: Quickly generate placeholder icons for rapid prototyping
- **Documentation**: Enhance technical documentation with relevant icons

### 🎨 Designers

- **Creative Inspiration**: Get AI-generated concepts to spark new ideas
- **Rapid Iteration**: Quickly generate multiple design variations
- **Client Presentations**: Provide diverse options for client review
- **Icon Libraries**: Build comprehensive icon sets for design systems

### 📈 Business Users

- **Brand Assets**: Generate icons that align with brand identity
- **Marketing Materials**: Create icons for presentations and marketing content
- **Internal Tools**: Design consistent icons for enterprise applications
- **Product Features**: Visualize product features and services

### 🎓 Educators & Students

- **Educational Content**: Generate icons for learning materials
- **Presentation Graphics**: Enhance slides and educational presentations
- **Learning Tools**: Create visual aids for better comprehension
- **Student Projects**: Access professional-quality icons for academic work

## 🔧 Flexible Configuration

### API Provider Support

- **OpenAI Official**: Direct integration with OpenAI's gpt-image-1 API
- **Custom Endpoints**: Configure alternative API providers
- **Proxy Support**: Use compatible third-party services like [Free DALL-E Proxy](https://github.com/Feiyuyu0503/free-dall-e-proxy)
- **Parameter Control**: Adjust image size, quality, and generation parameters

### Rate Limiting & Optimization

- **Built-in Rate Control**: Prevents API quota overuse
- **Smart Caching**: Avoids duplicate requests for identical prompts
- **Usage Monitoring**: Track your API usage and costs
- **Batch Optimization**: Efficient handling of multiple requests

## Deploy to Vercel

### Quick Deployment

1. Click the "Deploy with Vercel" button above
2. Connect your GitHub account
3. Configure environment variables:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `OPENAI_API_BASE_URL`: API endpoint (optional)
4. Deploy with one click

### Environment Variables

```bash
OPENAI_API_KEY=your-openai-api-key
OPENAI_API_BASE_URL=https://api.openai.com/v1  # or compatible endpoint
MAX_REQUESTS_PER_HOUR=50                        # optional: hourly rate limit
MAX_REQUESTS_PER_MINUTE=2                       # optional: per-minute rate limit
```

To restrict access, set `AUTH_CODE` to a long, random value in the server environment. Restart the server or redeploy the app. Use HTTPS. If you leave `AUTH_CODE` unset or empty, the generator stays public.

Open the app and enter the access code. The server sets an HttpOnly cookie that expires after 24 hours. If you change the code and restart the server, all users must enter the new code.

### Automatic Updates

- Push to main branch triggers automatic redeployment
- Environment variable changes trigger rebuilds
- Monitor deployment status in Vercel Dashboard

## How to Use

### Basic Usage

1. **Describe Your Icon**: Enter a clear description of the icon you want (e.g., "blue cloud icon with silver outline")
2. **Choose Style**: Select from preset styles or customize through descriptive words
3. **Generate**: Click the generate button and let AI create your icon
4. **Preview & Refine**: Review the result and adjust your description if needed
5. **Export**: Download in your preferred format (PNG, ICO, ICNS, JPEG)

### Pro Tips

- **Be Specific**: Use descriptive adjectives for colors, materials, and styles
- **Style Mixing**: Combine multiple style elements in your description
- **Batch Generation**: Modify keywords to create icon sets
- **Use History**: Leverage the history feature to revisit and reuse previous generations

### Example Prompts

- "Modern minimalist shopping cart icon in blue gradient"
- "Flat design email icon with rounded corners"
- "3D metallic gear icon with chrome finish"
- "Hand-drawn style tree icon in earth tones"

## Privacy & Security

- **Local Storage**: Generated icons are stored only in your browser
- **API Security**: Support for custom API endpoints to protect your keys
- **No Data Collection**: We don't collect personal information
- **Privacy First**: Your creations remain private and secure

## License

MIT License - Free to use, modify, and distribute
