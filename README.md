# Random Color Generator Widget

A Shadow DOM web component widget that generates random colors on toggle. Built with Next.js and vanilla JavaScript.

## Features

- ✅ Shadow DOM encapsulation (no style conflicts)
- ✅ 80vh height widget
- ✅ Toggle switch to generate random colors
- ✅ Works in any framework or plain HTML
- ✅ No dependencies required

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the widget.

## Deploy on Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. Deploy (Vercel will auto-detect Next.js settings)

After deployment, you'll get a URL like: `https://your-app-name.vercel.app`

## How to Use After Deployment

### Step 1: Include the Script

Add this script tag to your HTML (replace with your actual Vercel domain):

```html
<script src="https://your-app-name.vercel.app/color-widget.js"></script>
```

### Step 2: Use the Widget

Add the custom element anywhere in your HTML:

```html
<color-widget></color-widget>
```

### Complete Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website</title>
  <script src="https://your-app-name.vercel.app/color-widget.js"></script>
</head>
<body>
  <h1>Welcome to My Website</h1>
  
  <!-- Add the widget here -->
  <color-widget></color-widget>
  
</body>
</html>
```

### React/Next.js Example

```jsx
import Script from 'next/script';

export default function MyPage() {
  return (
    <>
      <Script src="https://your-app-name.vercel.app/color-widget.js" />
      <color-widget></color-widget>
    </>
  );
}
```

## Project Structure

- `/public/color-widget.js` - The Shadow DOM web component
- `/app/page.tsx` - Demo page showing the widget
- `/app/usage/page.tsx` - Detailed usage instructions

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
- [Shadow DOM](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)
