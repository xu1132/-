/**
 * 输入配置文件
 * 包含游戏中所有输入控制相关的配置参数和功能函数
 */

// 输入配置
const inputConfig = {
    // 键盘控制配置
    keyboard: {
        upKeys: ['ArrowUp', 'w', 'W'],
        downKeys: ['ArrowDown', 's', 'S'],
        leftKeys: ['ArrowLeft', 'a', 'A'],
        rightKeys: ['ArrowRight', 'd', 'D']
    },
    
    // 触摸控制配置
    touch: {
        joystickOuterId: 'joystickOuter',
        joystickInnerId: 'joystickInner',
        maxDistance: 50 // 摇杆最大移动距离
    }
};

// 输入相关功能函数
inputConfig.functions = {
    // 初始化输入系统
    initInputSystem: function() {
        // 获取摇杆元素
        this.joystickOuter = document.getElementById(inputConfig.touch.joystickOuterId);
        this.joystickInner = document.getElementById(inputConfig.touch.joystickInnerId);
        
        // 设置摇杆最大移动距离
        gameState.joystick.maxDistance = inputConfig.touch.maxDistance;
        
        // 设置事件监听
        this.setupEventListeners();
    },
    
    // 设置事件监听
    setupEventListeners: function() {
        // 键盘事件
        window.addEventListener('keydown', this.handleKeyDown.bind(this));
        window.addEventListener('keyup', this.handleKeyUp.bind(this));
        
        // 触摸控制
        if (this.joystickOuter && this.joystickInner) {
            this.joystickOuter.addEventListener('touchstart', this.handleTouchStart.bind(this));
            this.joystickOuter.addEventListener('touchmove', this.handleTouchMove.bind(this));
            this.joystickOuter.addEventListener('touchend', this.handleTouchEnd.bind(this));
            this.joystickOuter.addEventListener('touchcancel', this.handleTouchEnd.bind(this));
        }
    },
    
    // 处理键盘按下事件
    handleKeyDown: function(event) {
        switch (event.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                gameState.keys.up = true;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                gameState.keys.down = true;
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                gameState.keys.left = true;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                gameState.keys.right = true;
                break;
        }
    },
    
    // 处理键盘松开事件
    handleKeyUp: function(event) {
        switch (event.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                gameState.keys.up = false;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                gameState.keys.down = false;
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                gameState.keys.left = false;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                gameState.keys.right = false;
                break;
        }
    },
    
    // 处理触摸开始事件
    handleTouchStart: function(event) {
        event.preventDefault();
        const touch = event.touches[0];
        const rect = event.target.getBoundingClientRect();
        
        gameState.joystick.active = true;
        gameState.joystick.startX = touch.clientX - rect.left;
        gameState.joystick.startY = touch.clientY - rect.top;
        
        // 设置摇杆初始位置
        this.joystickInner.style.transform = `translate(-50%, -50%) translate(${gameState.joystick.startX - rect.width / 2}px, ${gameState.joystick.startY - rect.height / 2}px)`;
    },
    
    // 处理触摸移动事件
    handleTouchMove: function(event) {
        if (!gameState.joystick.active) return;
        
        event.preventDefault();
        const touch = event.touches[0];
        const rect = event.target.getBoundingClientRect();
        
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        
        // 计算与初始位置的距离
        const dx = x - gameState.joystick.startX;
        const dy = y - gameState.joystick.startY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // 限制在最大距离内
        if (distance > gameState.joystick.maxDistance) {
            const angle = Math.atan2(dy, dx);
            gameState.joystick.x = Math.cos(angle) * gameState.joystick.maxDistance;
            gameState.joystick.y = Math.sin(angle) * gameState.joystick.maxDistance;
        } else {
            gameState.joystick.x = dx;
            gameState.joystick.y = dy;
        }
        
        // 更新摇杆位置
        this.joystickInner.style.transform = `translate(-50%, -50%) translate(${gameState.joystick.x}px, ${gameState.joystick.y}px)`;
    },
    
    // 处理触摸结束事件
    handleTouchEnd: function(event) {
        event.preventDefault();
        gameState.joystick.active = false;
        gameState.joystick.x = 0;
        gameState.joystick.y = 0;
        
        // 重置摇杆位置
        this.joystickInner.style.transform = 'translate(-50%, -50%)';
    }
};
