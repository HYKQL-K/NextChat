import React from 'react';
import { useArtifactsStore } from '@/app/store/artifacts';

const Preview: React.FC = () => {
  const { codeContent, viewMode, close } = useArtifactsStore();

  // 生成iframe的内容
  const getIframeContent = () => {
    if (viewMode === 'react') {
      // 对于React代码，我们需要添加React和ReactDOM的引用
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>React Preview</title>
          <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
          <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
          <style>
            body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
          </style>
        </head>
        <body>
          <div id="root"></div>
          <script type="text/babel">
            ${codeContent}
          </script>
        </body>
        </html>
      `;
    } else {
      // 对于HTML和SVG代码，直接渲染
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>HTML/SVG Preview</title>
          <style>
            body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
          </style>
        </head>
        <body>
          ${codeContent}
        </body>
        </html>
      `;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-800">
      {/* 预览头部 */}
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
        <h2 className="text-lg font-semibold">代码预览</h2>
        <button
          onClick={close}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      {/* 预览内容 */}
      <div className="flex-1 overflow-hidden">
        <iframe
          srcDoc={getIframeContent()}
          className="w-full h-full border-none"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
};

export default Preview;