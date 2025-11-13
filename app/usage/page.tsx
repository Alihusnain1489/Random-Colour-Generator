export default function UsagePage() {
  const exampleDomain = 'your-app-name.vercel.app';
  
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <main className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-4">
            How to Use the Widget
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Embed the random color generator widget in any website
          </p>
        </div>

        <div className="space-y-8">
          {/* Step 1 */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              Step 1: Deploy to Vercel
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Deploy your app to Vercel. After deployment, note your domain URL.
            </p>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded text-sm">
              <code className="text-gray-800 dark:text-gray-200">
                vercel deploy
              </code>
            </div>
          </section>

          {/* Step 2 */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              Step 2: Include the Script
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Add this script tag to your HTML page (replace with your actual Vercel domain):
            </p>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-x-auto">
              <pre className="text-sm text-gray-800 dark:text-gray-200">
{`<script src="https://${exampleDomain}/color-widget.js"></script>`}
              </pre>
            </div>
          </section>

          {/* Step 3 */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              Step 3: Use the Widget
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Add the custom element anywhere in your HTML:
            </p>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-x-auto">
              <pre className="text-sm text-gray-800 dark:text-gray-200">
{`<color-widget></color-widget>`}
              </pre>
            </div>
          </section>

          {/* Complete Example */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              Complete Example
            </h2>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-x-auto">
              <pre className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website</title>
  <script src="https://${exampleDomain}/color-widget.js"></script>
</head>
<body>
  <h1>Welcome to My Website</h1>
  
  <!-- Add the widget here -->
  <color-widget></color-widget>
  
</body>
</html>`}
              </pre>
            </div>
          </section>

          {/* React Example */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              React/Next.js Example
            </h2>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-x-auto">
              <pre className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
{`import Script from 'next/script';

export default function MyPage() {
  return (
    <>
      <Script src="https://${exampleDomain}/color-widget.js" />
      <color-widget></color-widget>
    </>
  );
}`}
              </pre>
            </div>
          </section>

          {/* Features */}
          <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              Features
            </h2>
            <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              <li>✅ Shadow DOM encapsulation - no style conflicts</li>
              <li>✅ 80vh height - responsive design</li>
              <li>✅ Toggle to generate random colors</li>
              <li>✅ Works in any framework or plain HTML</li>
              <li>✅ No dependencies required</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}

