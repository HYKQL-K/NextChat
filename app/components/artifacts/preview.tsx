import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from "react";
import { IconButton } from "../button";
import { Card } from "../ui-lib";
import { useArtifactsStore } from "../../store/artifacts";
import { nanoid } from "nanoid";
import CloseIcon from "../../icons/close.svg";
import ReloadIcon from "../../icons/reload.svg";
import styles from "./preview.module.scss";

export type PreviewHandler = {
  reload: () => void;
};

const Preview = forwardRef<PreviewHandler>((props, ref) => {
  const { isOpen, codeContent, close } = useArtifactsStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [frameId, setFrameId] = useState<string>(nanoid());
  const [iframeHeight, setIframeHeight] = useState(600);

  useEffect(() => {
    const handleMessage = (e: any) => {
      const { id, height } = e.data;
      if (id === frameId) {
        setIframeHeight(height);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [frameId]);

  useImperativeHandle(ref, () => ({
    reload: () => {
      setFrameId(nanoid());
    },
  }));

  const srcDoc = React.useMemo(() => {
    if (!codeContent) return "";
    
    // 添加 ResizeObserver 脚本来动态调整 iframe 高度
    const resizeScript = `
      <script>
        window.addEventListener("DOMContentLoaded", () => {
          new ResizeObserver((entries) => {
            parent.postMessage({
              id: '${frameId}', 
              height: entries[0].target.clientHeight + 20
            }, '*');
          }).observe(document.body);
        });
      </script>
    `;
    
    // 如果是完整的 HTML 文档
    if (codeContent.includes("<!DOCTYPE") || codeContent.includes("<html")) {
      return codeContent.replace("<head>", `<head>${resizeScript}`);
    }
    
    // 如果是 HTML 片段，包装成完整的 HTML 文档
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; }
          </style>
          ${resizeScript}
        </head>
        <body>
          ${codeContent}
        </body>
      </html>
    `;
  }, [codeContent, frameId]);

  if (!isOpen) return null;

  return (
    <div className={styles["preview-container"]}>
      <Card className={styles["preview-card"]}>
        <div className={styles["preview-header"]}>
          <div className={styles["preview-title"]}>代码预览</div>
          <div className={styles["preview-actions"]}>
            <IconButton
              icon={<ReloadIcon />}
              bordered
              title="刷新"
              onClick={() => setFrameId(nanoid())}
            />
            <IconButton
              icon={<CloseIcon />}
              bordered
              title="关闭"
              onClick={close}
            />
          </div>
        </div>
        <div className={styles["preview-content"]}>
          <iframe
            ref={iframeRef}
            className={styles["preview-iframe"]}
            sandbox="allow-forms allow-modals allow-scripts allow-same-origin allow-popups allow-top-navigation"
            style={{ height: `${iframeHeight}px` }}
            srcDoc={srcDoc}
            key={frameId}
          />
        </div>
      </Card>
    </div>
  );
});

Preview.displayName = "Preview";

export default Preview;