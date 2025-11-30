// 测试脚本：在聊天界面中输入红色跳动爱心HTML代码
// 在浏览器控制台中运行此脚本

// 红色跳动爱心的HTML代码
const heartHTML = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background-color: #f5f5f5;
    }
    .heart {
      position: relative;
      width: 100px;
      height: 90px;
      animation: beat 1s infinite;
    }
    .heart:before,
    .heart:after {
      position: absolute;
      content: "";
      left: 50px;
      top: 0;
      width: 50px;
      height: 80px;
      background: #ff0000;
      border-radius: 50px 50px 0 0;
      transform: rotate(-45deg);
      transform-origin: 0 100%;
    }
    .heart:after {
      left: 0;
      transform: rotate(45deg);
      transform-origin: 100% 100%;
    }
    @keyframes beat {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); }
    }
  </style>
</head>
<body>
  <div class="heart"></div>
</body>
</html>
`;

// 查找输入框并设置值
const inputElement = document.querySelector('textarea[id="chat-input"]');
if (inputElement) {
  inputElement.value = heartHTML;
  inputElement.focus();
  console.log('已输入红色跳动爱心HTML代码到聊天输入框');
  console.log('请点击发送按钮查看预览效果');
} else {
  console.error('未找到聊天输入框');
}