import React, { useEffect, useRef, forwardRef, useImperativeHandle, useState } from "react";
import { useArtifactsStore } from "../../store";
import { Card } from "../ui-lib";
import { IconButton } from "../button";
import CloseIcon from "../../icons/close.svg";

export interface PreviewProps {
  className?: string;
}

export interface PreviewRef {
  reload: () => void;
}

export const Preview = forwardRef<PreviewRef, PreviewProps>((props, ref) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const artifactsStore = useArtifactsStore();
  const { isOpen, codeContent, viewMode } = artifactsStore;
  const [loading, setLoading] = useState(false);

  // 生成iframe的HTML内容
  const generateIframeContent = () => {
    if (!codeContent) return "";

    switch (viewMode) {
      case "react":
        // 尝试使用babel-standalone编译React代码
        return `
          <!DOCTYPE html>
          <html lang="zh-CN">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>React 预览</title>
            <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
            <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
            <script crossorigin src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
              }
              #root {
                min-height: 300px;
              }
            </style>
          </head>
          <body>
            <div id="root"></div>
            <script type="text/babel">
              const { useState } = React;
              
              // 注入用户代码
              ${codeContent}
              
              // 如果用户定义了组件，尝试渲染
              if (typeof App === 'function' || typeof App === 'object') {
                ReactDOM.render(React.createElement(App), document.getElementById('root'));
              } else {
                // 如果没有App组件，尝试执行代码
                try {
                  // 假设代码是自执行的
                } catch (e) {
                  console.error('预览错误:', e);
                  document.body.innerHTML = '<div style="color: red; padding: 20px;">React代码执行错误，请检查代码</div>';
                }
              }
            </script>
          </body>
          </html>
        `;

      case "svg":
        return `
          <!DOCTYPE html>
          <html lang="zh-CN">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>SVG 预览</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #f5f5f5;
              }
              svg {
                max-width: 100%;
                max-height: 100vh;
              }
            </style>
          </head>
          <body>
            ${codeContent}
          </body>
          </html>
        `;

      case "html":
      default:
        // 检查是否已经是完整的HTML文档
        if (codeContent.startsWith("<!DOCTYPE html") || codeContent.includes("<html")) {
          return codeContent;
        }
        // 否则包装成完整的HTML文档
        return `
          <!DOCTYPE html>
          <html lang="zh-CN">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>HTML 预览</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
              }
            </style>
          </head>
          <body>
            ${codeContent}
          </body>
          </html>
        `;
    }
  };

  // 重新加载预览
  const reload = () => {
    if (iframeRef.current) {
      setLoading(true);
      iframeRef.current.srcdoc = generateIframeContent();
      setTimeout(() => setLoading(false), 500);
    }
  };

  // 暴露reload方法给父组件
  useImperativeHandle(ref, () => ({
    reload,
  }));

  // 当代码内容变化时重新加载
  useEffect(() => {
    reload();
  }, [codeContent, viewMode]);

  if (!isOpen) return null;

  // 响应式样式
  const isMobile = window.innerWidth < 768;
  const containerStyle = {
    position: isMobile ? "fixed" as const : "absolute" as const,
    top: 0,
    right: 0,
    width: isMobile ? "100%" : "50%",
    height: "100%",
    backgroundColor: "#fff",
    zIndex: 1000,
    overflow: "hidden",
    boxShadow: isMobile ? "-5px 0 15px rgba(0,0,0,0.1)" : "-2px 0 10px rgba(0,0,0,0.1)",
  };

  return (
    <div style={containerStyle} className={props.className}>
      <Card style={{ height: "100%", display: "flex", flexDirection: "column", borderRadius: 0 }}>
        {/* 标题栏 */}
        <div style={{
          padding: "16px",
          borderBottom: "1px solid #eaeaea",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#f9f9f9",
        }}>
          <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 500 }}>
            {viewMode.toUpperCase()} 预览
          </h3>
          <IconButton
            icon={<CloseIcon />}
            size={20}
            onClick={() => artifactsStore.close()}
            style={{ backgroundColor: "transparent" }}
          />
        </div>

        {/* 预览区域 */}
        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          {loading && (
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 10,
            }}>
              加载中...
            </div>
          )}
          <iframe
            ref={iframeRef}
            style={{ width: "100%", height: "100%", border: "none" }}
            sandbox="allow-scripts allow-same-origin"
            title={`${viewMode} 预览`}
          />
        </div>
      </Card>
    </div>
  );
});

Preview.displayName = "Preview";