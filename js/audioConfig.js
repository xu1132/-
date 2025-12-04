/**
 * 音频配置文件
 * 包含游戏中所有音频相关的配置参数和功能函数
 */

// 音频配置
const audioConfig = {
    bgMusic: {
        enabled: false, // 禁用背景音乐
        volume: 0.3
    },
    eatSound: {
        enabled: true,
        volume: 0.5,
        frequency: 440, // A4音符
        duration: 0.1
    },
    gameOverSound: {
        enabled: false, // 禁用游戏结束音效
        volume: 0.5,
        frequency: 220, // A3音符
        duration: 0.5
    },
    winSound: {
        enabled: true,
        volume: 0.5,
        frequencies: [523.25, 659.25, 783.99], // C5, E5, G5 和弦
        duration: 0.3
    }
};

// 音频相关功能函数
audioConfig.functions = {
    // 播放吃食物音效
    playEatSound: function() {
        if (!audioConfig.eatSound.enabled || !gameState.audioContext) return;
        
        const config = audioConfig.eatSound;
        
        // 创建振荡器
        const oscillator = gameState.audioContext.createOscillator();
        const gainNode = gameState.audioContext.createGain();
        
        // 设置音色为正弦波
        oscillator.type = 'sine';
        oscillator.frequency.value = config.frequency;
        
        // 设置音量包络
        gainNode.gain.setValueAtTime(0, gameState.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(config.volume, gameState.audioContext.currentTime + 0.01);
        gainNode.gain.linearRampToValueAtTime(0, gameState.audioContext.currentTime + config.duration);
        
        // 连接节点
        oscillator.connect(gainNode);
        gainNode.connect(gameState.masterGainNode);
        
        // 开始和停止播放
        oscillator.start();
        oscillator.stop(gameState.audioContext.currentTime + config.duration + 0.1);
    },
    
    // 播放游戏结束音效
    playGameOverSound: function() {
        if (!audioConfig.gameOverSound.enabled || !gameState.audioContext) return;
        
        const config = audioConfig.gameOverSound;
        
        // 创建振荡器
        const oscillator = gameState.audioContext.createOscillator();
        const gainNode = gameState.audioContext.createGain();
        
        // 设置音色为锯齿波
        oscillator.type = 'sawtooth';
        oscillator.frequency.value = config.frequency;
        
        // 设置音量包络
        gainNode.gain.setValueAtTime(0, gameState.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(config.volume, gameState.audioContext.currentTime + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, gameState.audioContext.currentTime + config.duration);
        
        // 连接节点
        oscillator.connect(gainNode);
        gainNode.connect(gameState.masterGainNode);
        
        // 开始和停止播放
        oscillator.start();
        oscillator.stop(gameState.audioContext.currentTime + config.duration + 0.1);
    },
    
    // 播放胜利音效
    playWinSound: function() {
        if (!audioConfig.winSound.enabled || !gameState.audioContext) return;
        
        const config = audioConfig.winSound;
        
        // 创建多个振荡器来播放和弦
        config.frequencies.forEach((frequency, index) => {
            const oscillator = gameState.audioContext.createOscillator();
            const gainNode = gameState.audioContext.createGain();
            
            // 设置音色为正弦波
            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;
            
            // 设置音量包络
            gainNode.gain.setValueAtTime(0, gameState.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(config.volume / config.frequencies.length, 
                gameState.audioContext.currentTime + 0.01 + index * 0.05);
            gainNode.gain.linearRampToValueAtTime(0, gameState.audioContext.currentTime + config.duration + index * 0.05);
            
            // 连接节点
            oscillator.connect(gainNode);
            gainNode.connect(gameState.masterGainNode);
            
            // 开始和停止播放
            oscillator.start();
            oscillator.stop(gameState.audioContext.currentTime + config.duration + index * 0.05 + 0.1);
        });
    },
    
    // 开始播放背景音乐
    startBackgroundMusic: function() {
        if (!audioConfig.bgMusic.enabled || !gameState.audioContext) return;
        
        // 停止之前的背景音乐
        this.stopBackgroundMusic();
        
        // 创建背景音乐音量控制节点
        gameState.bgMusicGainNode = gameState.audioContext.createGain();
        gameState.bgMusicGainNode.gain.value = audioConfig.bgMusic.volume;
        gameState.bgMusicGainNode.connect(gameState.masterGainNode);
        
        // 简单的背景音乐模式
        const notes = [392.00, 440.00, 349.23, 392.00]; // G4, A4, F4, G4
        let noteIndex = 0;
        
        // 播放背景音乐的函数
        function playNextNote() {
            if (!gameState.bgMusicGainNode) return; // 检查是否已经停止
            
            const oscillator = gameState.audioContext.createOscillator();
            oscillator.type = 'sine';
            oscillator.frequency.value = notes[noteIndex];
            
            // 加入到振荡器数组以便后续停止
            gameState.bgMusicOscillators.push(oscillator);
            
            // 设置音量包络
            const gainNode = gameState.audioContext.createGain();
            gainNode.gain.setValueAtTime(0, gameState.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(1, gameState.audioContext.currentTime + 0.05);
            gainNode.gain.linearRampToValueAtTime(0.8, gameState.audioContext.currentTime + 0.1);
            gainNode.gain.linearRampToValueAtTime(0, gameState.audioContext.currentTime + 0.9);
            
            // 连接节点
            oscillator.connect(gainNode);
            gainNode.connect(gameState.bgMusicGainNode);
            
            // 开始和停止播放
            oscillator.start();
            oscillator.stop(gameState.audioContext.currentTime + 1.0);
            
            // 移除已停止的振荡器
            setTimeout(() => {
                const index = gameState.bgMusicOscillators.indexOf(oscillator);
                if (index !== -1) {
                    gameState.bgMusicOscillators.splice(index, 1);
                }
            }, 1000);
            
            // 切换到下一个音符
            noteIndex = (noteIndex + 1) % notes.length;
        }
        
        // 每800毫秒播放一个音符
        gameState.bgMusicInterval = setInterval(playNextNote, 800);
        
        // 立即播放第一个音符
        playNextNote();
    },
    
    // 停止播放背景音乐
    stopBackgroundMusic: function() {
        // 停止所有背景音乐振荡器
        gameState.bgMusicOscillators.forEach(oscillator => {
            try {
                oscillator.stop();
            } catch (error) {
                // 忽略已经停止的振荡器
            }
        });
        gameState.bgMusicOscillators = [];
        
        // 清除定时器
        if (gameState.bgMusicInterval) {
            clearInterval(gameState.bgMusicInterval);
            gameState.bgMusicInterval = null;
        }
        
        // 断开背景音乐音量控制节点
        if (gameState.bgMusicGainNode) {
            gameState.bgMusicGainNode.disconnect();
            gameState.bgMusicGainNode = null;
        }
    }
};