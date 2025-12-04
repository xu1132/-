/**
 * 游戏配置文件
 * 包含游戏的核心参数和设置
 */

// 游戏核心配置
const gameConfig = {
    // 玩家初始属性
    initialPlayerSize: 25,     // 玩家初始大小（像素）
    initialPlayerSpeed: 3,     // 玩家初始速度
    
    // 食物配置
    minFoodSize: 5,            // 食物最小尺寸
    maxFoodSize: 40,           // 食物最大尺寸
    foodCount: 50,             // 初始食物数量
    
    // NPC配置
    npcCount: 50,              // 初始NPC数量
    
    // 游戏时间设置
    gameTime: 60 * 1000,       // 游戏时长（毫秒），默认为1分钟
    
    
    /**
     * 难度设置
     * 不同难度级别会影响游戏的多个参数
     */
    difficulty: {
        easy: {
            foodCount: 40,              // 食物数量
            speedMultiplier: 0.8,       // 玩家速度倍率
            growthRate: 0.8,            // 成长率
            npcCount: 8,                // NPC数量
            npcSpeedMultiplier: 0.8     // NPC速度倍率
        },
        normal: {
            foodCount: 50,              // 食物数量
            speedMultiplier: 1.0,       // 玩家速度倍率
            growthRate: 1.0,            // 成长率
            npcCount: 10,               // NPC数量
            npcSpeedMultiplier: 1.0     // NPC速度倍率
        },
        hard: {
            foodCount: 60,              // 食物数量
            speedMultiplier: 1.2,       // 玩家速度倍率
            growthRate: 0.7,            // 成长率（降低，使游戏更难）
            npcCount: 15,               // NPC数量（增加，使游戏更难）
            npcSpeedMultiplier: 1.2     // NPC速度倍率（增加，使游戏更难）
        }
    },
    
    /**
     * 关卡配置
     * 定义游戏的关卡结构和内容
     */
    levels: [
        {
            level: 1,                  // 关卡编号
            name: "第一关",            // 关卡名称
            mapWidth: 1500,            // 地图宽度（像素）
            mapHeight: 1125,           // 地图高度（像素）
            
            /**
             * NPC生成配置
             * 定义不同时间点生成的NPC类型和数量
             */
            npcSpawnConfig: [
                // 第一波：游戏开始立即生成的小型NPC
                {
                    size: 15,           // NPC大小（像素）
                    count: 10,          // 生成数量
                    spawnTime: 0,       // 开始生成时间（毫秒）
                    interval: 1         // 生成间隔（秒）
                },
                // 第二波：游戏开始10秒后生成的中型NPC
                {
                    size: 25,           // NPC大小（像素）
                    count: 1,           // 生成数量
                    spawnTime: 10000,   // 开始生成时间（毫秒）
                    interval: 1         // 生成间隔（秒）
                }
            ],
            
            gameTime: 60 * 1000        // 关卡时长（毫秒）
        },
        {
            level: 2,                  // 关卡编号
            name: "第二关",            // 关卡名称
            mapWidth: 3000,            // 地图宽度（像素）
            mapHeight: 2250,           // 地图高度（像素）
            
            /**
             * NPC生成配置
             * 定义不同时间点生成的NPC类型和数量
             */
            npcSpawnConfig: [
                // 第一波：立即生成的小型NPC
                {
                    size: 15,           // NPC大小（像素）
                    count: 8,           // 生成数量
                    spawnTime: 0,       // 开始生成时间（毫秒）
                    interval: 1         // 生成间隔（秒）
                },
                // 第二波：5秒后生成的中型NPC
                {
                    size: 25,           // NPC大小（像素）
                    count: 6,           // 生成数量
                    spawnTime: 5000,    // 开始生成时间（毫秒）
                    interval: 1         // 生成间隔（秒）
                },
                // 第三波：30秒后生成的大型NPC
                {
                    size: 35,           // NPC大小（像素）
                    count: 4,           // 生成数量
                    spawnTime: 30000,   // 开始生成时间（毫秒）
                    interval: 1         // 生成间隔（秒）
                },
                // 第四波：60秒后生成的BOSS级NPC
                {
                    size: 43,           // NPC大小（像素）
                    count: 1,           // 生成数量
                    spawnTime: 60000,   // 开始生成时间（毫秒）
                    interval: 1         // 生成间隔（秒）
                }
            ],
            
            gameTime: 90 * 1000        // 关卡时长（毫秒）
        }
    ]
};

/**
 * 游戏状态对象
 * 存储游戏运行过程中的所有动态数据
 */
const gameState = {
    // 音频系统相关
    audioContext: null,             // Web Audio API上下文
    masterGainNode: null,           // 主音量控制节点
    bgMusicOscillators: [],         // 背景音乐振荡器数组
    bgMusicGainNode: null,          // 背景音乐音量控制节点
    bgMusicInterval: null,          // 背景音乐定时器
    
    // Canvas相关
    canvas: null,                   // Canvas元素
    ctx: null,                      // Canvas 2D上下文
    width: 0,                       // Canvas宽度
    height: 0,                      // Canvas高度
    
    // 相机系统
    camera: {
        x: 0,                       // 相机X坐标
        y: 0,                       // 相机Y坐标
        followSpeed: 0.1,           // 相机跟随速度（0-1）
        shake: 0                    // 相机抖动强度
    },
    
    // 玩家状态
    player: {
        x: 0,                       // 玩家X坐标
        y: 0,                       // 玩家Y坐标
        size: gameConfig.initialPlayerSize, // 玩家大小
        speed: gameConfig.initialPlayerSpeed, // 玩家速度
        color: '#FFFFFF',           // 玩家颜色
        vx: 0,                      // X方向速度分量
        vy: 0                       // Y方向速度分量
    },
    
    // NPC相关
    npcs: [],                       // NPC对象数组
    npcUpdateTime: 0,               // NPC更新时间戳
    npcSpawnTimers: [],             // NPC生成计时器数组
    
    // 输入状态
    keys: {
        up: false,                  // 上方向键状态
        down: false,                // 下方向键状态
        left: false,                // 左方向键状态
        right: false                // 右方向键状态
    },
    
    // 游戏状态
    score: 0,                       // 玩家得分
    gameTime: gameConfig.gameTime,  // 游戏剩余时间（毫秒）
    startTime: 0,                   // 游戏开始时间戳
    isGameOver: false,              // 游戏是否结束
    isWin: false,                   // 是否胜利
    currentDifficulty: 'normal',    // 当前难度级别
    currentLevel: 1,                // 当前关卡
    totalLevels: gameConfig.levels.length, // 总关卡数
    
    // 触摸摇杆状态
    joystick: {
        active: false,              // 摇杆是否激活
        x: 0,                       // 摇杆X轴偏移
        y: 0,                       // 摇杆Y轴偏移
        startX: 0,                  // 摇杆起始X坐标
        startY: 0,                  // 摇杆起始Y坐标
        maxDistance: 50             // 摇杆最大移动距离
    },
    
    animationFrameId: null          // 动画帧ID
};

/**
 * 初始化游戏
 * 负责游戏启动时的所有初始化工作
 */
function initGame() {
    // 获取Canvas元素和上下文
    gameState.canvas = document.getElementById('gameCanvas');
    gameState.ctx = gameState.canvas.getContext('2d');
    
    // 设置Canvas大小并监听窗口大小变化
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // 初始化音频系统
    initAudioSystem();
    
    // 初始化玩家位置
    resetPlayer();
    
    // 设置事件监听
    setupEventListeners();
    
    // 显示开始屏幕
    document.getElementById('startScreen').style.display = 'flex';
    
    // 初始化皮肤管理器
    skinManager.init();
}

/**
 * 初始化音频系统
 * 创建Web Audio API上下文和音频节点
 * 处理浏览器兼容性问题
 */
function initAudioSystem() {
    try {
        // 创建音频上下文（处理浏览器兼容性）
        window.AudioContext = window.AudioContext || window.webkitAudioContext;
        gameState.audioContext = new AudioContext();
        
        // 创建主音量控制节点
        gameState.masterGainNode = gameState.audioContext.createGain();
        gameState.masterGainNode.gain.value = 1.0;
        gameState.masterGainNode.connect(gameState.audioContext.destination);
        
        console.log('音频系统初始化成功');
    } catch (error) {
        console.error('无法初始化音频系统:', error);
        console.warn('您的浏览器不支持Web Audio API，游戏将无法播放音效');
        
        // 禁用所有音频功能
        audioConfig.bgMusic.enabled = false;
        audioConfig.eatSound.enabled = false;
        audioConfig.gameOverSound.enabled = false;
        audioConfig.winSound.enabled = false;
    }
}

/**
 * 重置玩家状态
 * 将玩家恢复到初始状态，包括位置、大小和速度
 * 同时重置相机位置
 */
function resetPlayer() {
    // 玩家初始位置在地图中心
    gameState.player.x = mapConfig.width / 2;
    gameState.player.y = mapConfig.height / 2;
    
    // 重置玩家大小和速度
    gameState.player.size = gameConfig.initialPlayerSize;
    gameState.player.speed = gameConfig.initialPlayerSpeed;
    
    // 重置速度分量
    gameState.player.vx = 0;
    gameState.player.vy = 0;
    
    // 重置相机位置，使其居中显示玩家
    gameState.camera.x = gameState.player.x - gameState.width / 2;
    gameState.camera.y = gameState.player.y - gameState.height / 2;
    gameState.camera.shake = 0;
}

/**
 * 设置事件监听
 * 为游戏中的各种UI元素添加事件监听器
 */
function setupEventListeners() {
    // 开始按钮点击事件
    document.getElementById('startButton').addEventListener('click', startGame);
    
    // 重新开始按钮点击事件（各种结束屏幕）
    document.getElementById('restartButton').addEventListener('click', restartGame);
    document.getElementById('winRestartButton').addEventListener('click', restartGame);
    document.getElementById('timeUpRestartButton').addEventListener('click', restartGame);
    
    // 下一关按钮点击事件
    document.getElementById('nextLevelButton').addEventListener('click', goToNextLevel);
    
    // 难度选择按钮点击事件
    const difficultyButtons = document.querySelectorAll('.difficulty-button');
    difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有按钮的选中状态
            difficultyButtons.forEach(btn => btn.classList.remove('active'));
            // 设置当前按钮为选中状态
            button.classList.add('active');
            // 更新游戏状态中的当前难度
            gameState.currentDifficulty = button.dataset.difficulty;
        });
    });
    
    // 初始化输入系统（键盘和触摸控制）
    inputConfig.functions.initInputSystem();
}

/**
 * 开始游戏
 * 负责游戏开始时的所有准备工作
 * 包括初始化游戏状态、设置关卡参数、生成NPC等
 */
function startGame() {
    // 隐藏开始屏幕
    document.getElementById('startScreen').style.display = 'none';
    
    // 重置游戏状态
    gameState.score = 0;                // 重置分数
    gameState.isGameOver = false;        // 游戏未结束
    gameState.isWin = false;             // 未胜利
    gameState.startTime = Date.now();    // 记录游戏开始时间
    
    // 清空NPC生成计时器
    gameState.npcSpawnTimers.forEach(timer => clearTimeout(timer));
    gameState.npcSpawnTimers = [];
    
    // 根据当前关卡设置游戏参数
    const currentLevelConfig = gameConfig.levels.find(level => level.level === gameState.currentLevel);
    if (currentLevelConfig) {
        // 设置关卡时间
        gameState.gameTime = currentLevelConfig.gameTime;
        
        // 更新地图大小
        if (currentLevelConfig.mapWidth && currentLevelConfig.mapHeight) {
            mapConfig.functions.updateMapSize(currentLevelConfig.mapWidth, currentLevelConfig.mapHeight);
        } else {
            mapConfig.functions.updateMapSize(); // 使用默认大小
        }
    } else {
        // 如果找不到关卡配置，使用默认值
        gameState.gameTime = gameConfig.gameTime;
        mapConfig.functions.updateMapSize(); // 使用默认大小
    }
    
    // 更新UI显示
    document.getElementById('score').textContent = gameState.score;
    
    // 重置玩家状态
    resetPlayer();
    
    // 生成NPC
    npcConfig.functions.generateNPCs();
    
    // 开始播放背景音乐
    audioConfig.functions.startBackgroundMusic();
    
    // 开始游戏主循环
    gameLoop();
}

// 重新开始游戏
function restartGame() {
    // 隐藏所有结束屏幕
    document.getElementById('gameOverScreen').style.display = 'none';
    document.getElementById('winScreen').style.display = 'none';
    document.getElementById('timeUpScreen').style.display = 'none';
    
    // 显示开始屏幕
    document.getElementById('startScreen').style.display = 'flex';
    
    // 清空NPC数组
    gameState.npcs = [];
    
    // 清空NPC生成计时器
    gameState.npcSpawnTimers.forEach(timer => clearTimeout(timer));
    gameState.npcSpawnTimers = [];

    //重置关卡数
    gameState.currentLevel = 1;
    
    // 取消动画帧
    if (gameState.animationFrameId) {
        cancelAnimationFrame(gameState.animationFrameId);
        gameState.animationFrameId = null;
    }
    
}

// 进入下一关
function goToNextLevel() {
    // 隐藏胜利屏幕
    document.getElementById('winScreen').style.display = 'none';
    
    // 增加关卡
    gameState.currentLevel++;
    
    // 如果超过最大关卡，回到第一关
    if (gameState.currentLevel > gameState.totalLevels) {
        gameState.currentLevel = 1;
    }
    
    // 清空NPC数组
    gameState.npcs = [];
    
    // 清空NPC生成计时器
    gameState.npcSpawnTimers.forEach(timer => clearTimeout(timer));
    gameState.npcSpawnTimers = [];
    
    // 取消动画帧
    if (gameState.animationFrameId) {
        cancelAnimationFrame(gameState.animationFrameId);
        gameState.animationFrameId = null;
    }
    
    
    // 开始新关卡
    startGame();
}

// 游戏循环
function gameLoop() {
    // 检查游戏是否已经结束
    if (gameState.isGameOver) {
        return;
    }
    
    // 计算剩余时间
    const elapsedTime = Date.now() - gameState.startTime;
    const remainingTime = gameState.gameTime - elapsedTime;
    
    // 更新计时器显示
    updateTimerDisplay(remainingTime);
    
    // 检查游戏是否结束
    if (remainingTime <= 0) {
        endGame(false, 'timeUp'); // 时间结束，玩家失败
        return;
    }
    
    // 检查是否吃光所有球（胜利条件）
    if (gameState.npcs.length === 0) {
        endGame(true); // 吃光所有球，玩家胜利
        return;
    }
    
    // 更新游戏状态
    update();
    
    // 渲染游戏
    render();
    
    // 继续游戏循环
    gameState.animationFrameId = requestAnimationFrame(gameLoop);
}

// 更新游戏状态
function update() {
    // 更新玩家速度
    updatePlayerSpeed();
    
    // 移动玩家
    movePlayer();
    
    // 更新NPC
    npcConfig.functions.updateNPCs();
    
    // 检查NPC碰撞
    npcConfig.functions.checkNPCCollisions();
    
}

// 更新玩家速度
function updatePlayerSpeed() {
    const difficulty = gameConfig.difficulty[gameState.currentDifficulty];
    const speed = gameState.player.speed * difficulty.speedMultiplier;
    
    // 重置速度
    gameState.player.vx = 0;
    gameState.player.vy = 0;
    
    // 根据键盘输入更新速度
    if (gameState.keys.up) {
        gameState.player.vy = -speed;
    }
    if (gameState.keys.down) {
        gameState.player.vy = speed;
    }
    if (gameState.keys.left) {
        gameState.player.vx = -speed;
    }
    if (gameState.keys.right) {
        gameState.player.vx = speed;
    }
    
    // 如果有触摸输入，使用触摸输入
    if (gameState.joystick.active) {
        const angle = Math.atan2(gameState.joystick.y, gameState.joystick.x);
        gameState.player.vx = Math.cos(angle) * speed;
        gameState.player.vy = Math.sin(angle) * speed;
    }
    
    // 归一化速度，确保斜向移动速度相同
    const magnitude = Math.sqrt(gameState.player.vx * gameState.player.vx + gameState.player.vy * gameState.player.vy);
    if (magnitude > 0) {
        gameState.player.vx = (gameState.player.vx / magnitude) * speed;
        gameState.player.vy = (gameState.player.vy / magnitude) * speed;
    }
}

// 移动玩家
function movePlayer() {
    // 更新玩家位置
    gameState.player.x += gameState.player.vx;
    gameState.player.y += gameState.player.vy;
    
    // 地图边界检查
    const borderSize = mapConfig.borderSize;
    const minX = borderSize + gameState.player.size;
    const maxX = mapConfig.width - borderSize - gameState.player.size;
    const minY = borderSize + gameState.player.size;
    const maxY = mapConfig.height - borderSize - gameState.player.size;
    
    if (gameState.player.x < minX) {
        gameState.player.x = minX;
        gameState.camera.shake = 5; // 碰到左边界时相机抖动
    }
    if (gameState.player.x > maxX) {
        gameState.player.x = maxX;
        gameState.camera.shake = 5; // 碰到右边界时相机抖动
    }
    if (gameState.player.y < minY) {
        gameState.player.y = minY;
        gameState.camera.shake = 5; // 碰到上边界时相机抖动
    }
    if (gameState.player.y > maxY) {
        gameState.player.y = maxY;
        gameState.camera.shake = 5; // 碰到下边界时相机抖动
    }
    
    // 更新相机位置
    mapConfig.functions.updateCamera();
}

// 结束游戏
function endGame(isWin, reason = null) {
    gameState.isGameOver = true;
    gameState.isWin = isWin;
    
    // 取消动画帧
    if (gameState.animationFrameId) {
        cancelAnimationFrame(gameState.animationFrameId);
        gameState.animationFrameId = null;
    }
    
    // 清空NPC生成计时器
    gameState.npcSpawnTimers.forEach(timer => clearTimeout(timer));
    gameState.npcSpawnTimers = [];
    
    // 停止背景音乐
    audioConfig.functions.stopBackgroundMusic();
    
    // 计算游戏时长（秒）
    const timePlayed = (Date.now() - gameState.startTime) / 1000;
    
    if (isWin) {
        // 播放胜利音效
        audioConfig.functions.playWinSound();
        
        // 显示胜利屏幕
        const elapsedTime = Date.now() - gameState.startTime;
        const seconds = Math.floor(elapsedTime / 1000);
        const timeString = `${seconds < 10 ? '0' : ''}${seconds}秒`;
        
        // 更新关卡信息
        document.getElementById('currentLevel').textContent = gameState.currentLevel;
        document.getElementById('totalLevels').textContent = gameState.totalLevels;
        
        // 更新用时显示
        document.getElementById('winTime').textContent = timeString;
        
        // 根据当前关卡决定是否显示下一关按钮
        const nextLevelButton = document.getElementById('nextLevelButton');
        if (gameState.currentLevel < gameState.totalLevels) {
            nextLevelButton.style.display = 'block';
        } else {
            nextLevelButton.style.display = 'none';
        }
        
        document.getElementById('winScreen').style.display = 'flex';
        
        // 处理游戏胜利后的奖励和成就
        if (typeof achievementSystem !== 'undefined') {
            // 根据得分换算金币
            const coinsEarned = achievementSystem.convertScoreToCoins(gameState.score);
            
            // 更新玩家统计数据
            achievementSystem.updateStats({
                score: gameState.score,
                win: true,
                winTime: seconds,
                timePlayed: timePlayed
            });
            
            // 显示获得金币的提示
            setTimeout(() => {
                alert(`恭喜获胜！获得 ${coinsEarned} 金币奖励！`);
            }, 1000);
        }
    } else {
        // 播放游戏结束音效
        audioConfig.functions.playGameOverSound();
        
        // 根据失败原因显示不同的屏幕
        if (reason === 'timeUp') {
            // 显示时间用完屏幕
            document.getElementById('timeUpScore').textContent = gameState.score;
            document.getElementById('timeUpScreen').style.display = 'flex';
        } else {
            // 默认显示游戏结束屏幕（玩家被吃掉）
            document.getElementById('finalScore').textContent = gameState.score;
            document.getElementById('gameOverScreen').style.display = 'flex';
        }
        
        // 处理游戏失败后的统计数据
        if (typeof achievementSystem !== 'undefined') {
            // 更新玩家统计数据
            achievementSystem.updateStats({
                score: gameState.score,
                win: false,
                timePlayed: timePlayed
            });
        }
    }
}

// 更新计时器显示
function updateTimerDisplay(remainingTime) {
    const minutes = Math.floor(remainingTime / 60000);
    const seconds = Math.floor((remainingTime % 60000) / 1000);
    document.getElementById('timer').textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

// 渲染游戏
function render() {
    // 清空画布
    gameState.ctx.clearRect(0, 0, gameState.width, gameState.height);
    
    // 保存当前状态
    gameState.ctx.save();
    
    // 应用相机平移
    gameState.ctx.translate(-gameState.camera.x, -gameState.camera.y);
    
    // 绘制地图
    mapConfig.functions.drawMap();
    
    // 绘制NPC（只绘制视口内的NPC）
    drawVisibleNPCs();
    
    // 绘制玩家
    drawCircle(gameState.player.x, gameState.player.y, gameState.player.size, gameState.player.color);
    
    // 恢复状态
    gameState.ctx.restore();
    
    // 绘制小地图到右上角
    const miniMapSize = 150;
    const miniMapX = gameState.width - miniMapSize - 10; // 距离右侧10px
    const miniMapY = 10; // 距离顶部10px
    mapConfig.functions.drawMiniMap(miniMapX, miniMapY, miniMapSize, miniMapSize);
}

// 只绘制视口内的NPC
function drawVisibleNPCs() {
    // 计算视口边界
    const viewportLeft = gameState.camera.x - 100;
    const viewportRight = gameState.camera.x + gameState.width + 100;
    const viewportTop = gameState.camera.y - 100;
    const viewportBottom = gameState.camera.y + gameState.height + 100;
    
    for (const npc of gameState.npcs) {
        // 检查NPC是否在视口内
        if (npc.x + npc.size >= viewportLeft && 
            npc.x - npc.size <= viewportRight && 
            npc.y + npc.size >= viewportTop && 
            npc.y - npc.size <= viewportBottom) {
            drawCircle(npc.x, npc.y, npc.size, npc.color);

        }
    }
}

// 绘制小地图
function drawMiniMap() {
    const miniMapSize = 150; // 小地图大小
    const borderSize = 3; // 边框大小
    const padding = 10; // 内边距
    
    // 计算小地图位置（右下角）
    const x = gameState.width - miniMapSize - padding;
    const y = gameState.height - miniMapSize - padding;
    
    // 绘制小地图背景
    gameState.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    gameState.ctx.fillRect(x, y, miniMapSize, miniMapSize);
    
    // 绘制小地图边框
    gameState.ctx.strokeStyle = '#3B82F6';
    gameState.ctx.lineWidth = borderSize;
    gameState.ctx.strokeRect(x, y, miniMapSize, miniMapSize);
    
    // 计算缩放比例
    const scaleX = (miniMapSize - borderSize * 2) / gameConfig.map.width;
    const scaleY = (miniMapSize - borderSize * 2) / gameConfig.map.height;
    
    // 绘制玩家位置（红点）
    const playerMiniX = x + borderSize + gameState.player.x * scaleX;
    const playerMiniY = y + borderSize + gameState.player.y * scaleY;
    const playerMiniSize = Math.max(3, gameState.player.size * scaleX);
    
    gameState.ctx.fillStyle = '#EF4444';
    gameState.ctx.beginPath();
    gameState.ctx.arc(playerMiniX, playerMiniY, playerMiniSize, 0, Math.PI * 2);
    gameState.ctx.fill();
    
    // 绘制视口范围（半透明蓝框）
    const viewportWidth = gameState.width * scaleX;
    const viewportHeight = gameState.height * scaleY;
    const viewportX = x + borderSize + gameState.camera.x * scaleX;
    const viewportY = y + borderSize + gameState.camera.y * scaleY;
    
    gameState.ctx.strokeStyle = 'rgba(59, 130, 246, 0.8)';
    gameState.ctx.lineWidth = 2;
    gameState.ctx.strokeRect(viewportX, viewportY, viewportWidth, viewportHeight);
    
    // 绘制NPC位置（小点）
    for (const npc of gameState.npcs) {
        const npcMiniX = x + borderSize + npc.x * scaleX;
        const npcMiniY = y + borderSize + npc.y * scaleY;
        const npcMiniSize = Math.max(2, npc.size * scaleX * 0.7);
        
        gameState.ctx.fillStyle = npc.color;
        gameState.ctx.beginPath();
        gameState.ctx.arc(npcMiniX, npcMiniY, npcMiniSize, 0, Math.PI * 2);
        gameState.ctx.fill();
        
        // 在NPC上绘制一个小点表示方向
        const angle = Math.atan2(npc.vy, npc.vx);
        const dotX = npcMiniX + Math.cos(angle) * npcMiniSize * 0.6;
        const dotY = npcMiniY + Math.sin(angle) * npcMiniSize * 0.6;
        
        gameState.ctx.fillStyle = 'white';
        gameState.ctx.beginPath();
        gameState.ctx.arc(dotX, dotY, 1, 0, Math.PI * 2);
        gameState.ctx.fill();
    }
    
    // 绘制小地图标题
    gameState.ctx.fillStyle = 'white';
    gameState.ctx.font = '12px Arial';
    gameState.ctx.fillText('地图', x + 5, y + 15);
}

// 绘制圆形
function drawCircle(x, y, size, color) {
    gameState.ctx.beginPath();
    gameState.ctx.arc(x, y, size, 0, Math.PI * 2);
    gameState.ctx.fillStyle = color;
    gameState.ctx.fill();
    
    // 添加发光效果
    const gradient = gameState.ctx.createRadialGradient(x, y, 0, x, y, size);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    gameState.ctx.beginPath();
    gameState.ctx.arc(x, y, size, 0, Math.PI * 2);
    gameState.ctx.fillStyle = gradient;
    gameState.ctx.fill();
}

// 调整Canvas大小
function resizeCanvas() {
    gameState.width = window.innerWidth;
    gameState.height = window.innerHeight;
    
    gameState.canvas.width = gameState.width;
    gameState.canvas.height = gameState.height;
    
    // 如果游戏已经开始，更新相机位置
    if (gameState.startTime > 0) {
        // 确保相机位置在边界内
        const maxCameraX = mapConfig.width - gameState.width;
        const maxCameraY = mapConfig.height - gameState.height;
        
        gameState.camera.x = Math.max(0, Math.min(maxCameraX, gameState.camera.x));
        gameState.camera.y = Math.max(0, Math.min(maxCameraY, gameState.camera.y));
    }
}

// 页面加载完成后初始化游戏
window.addEventListener('DOMContentLoaded', initGame);