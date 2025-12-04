/**
 * 成就与金币系统
 * 负责处理游戏中的成就解锁、金币奖励和皮肤解锁功能
 */

const achievementSystem = {
    // 玩家数据
    playerData: {
        coins: 0,
        achievements: [],
        unlockedSkins: ['default'],
        stats: {
            totalGamesPlayed: 0,
            totalWins: 0,
            totalScore: 0,
            highScore: 0,
            totalTimePlayed: 0
        }
    },
    
    // 成就配置
    achievements: [
        {
            id: 'first_win',
            name: '初次胜利',
            description: '赢得第一场游戏',
            reward: 100,
            condition: (stats) => stats.totalWins >= 1,
            unlocked: false
        },
        {
            id: 'score_master',
            name: '得分大师',
            description: '单次游戏得分达到500分',
            reward: 200,
            condition: (stats) => stats.highScore >= 500,
            unlocked: false
        },
        {
            id: 'persistence',
            name: '坚持不懈',
            description: '累计玩10场游戏',
            reward: 150,
            condition: (stats) => stats.totalGamesPlayed >= 10,
            unlocked: false
        },
        {
            id: 'speed_demon',
            name: '速度恶魔',
            description: '在30秒内完成一局游戏',
            reward: 250,
            condition: (stats) => stats.fastestWinTime !== null && stats.fastestWinTime <= 30,
            unlocked: false
        },
        {
            id: 'collectionist',
            name: '收藏家',
            description: '解锁3个不同的地图皮肤',
            reward: 300,
            condition: (playerData) => playerData.unlockedSkins.length >= 3,
            unlocked: false
        },
        {
            id: 'grand_master',
            name: '游戏大师',
            description: '累计得分达到5000分',
            reward: 500,
            condition: (stats) => stats.totalScore >= 5000,
            unlocked: false
        }
    ],
    
    // 皮肤价格配置
    skinPrices: {
        ocean: 300,
        forest: 500,
        desert: 800,
        space: 1200,
        volcano: 2000,
        football: 1500,
        sky: 800
    },
    
    // 初始化成就系统
    init: function() {
        // 加载保存的数据
        this.loadData();
        
        // 更新UI显示
        this.updateCoinDisplay();
        
        // 检查成就解锁
        this.checkAchievements();
    },
    
    // 加载保存的数据
    loadData: function() {
        console.log('开始加载玩家数据');
        try {
            const savedData = localStorage.getItem('playerData');
            if (savedData) {
                console.log('找到保存的玩家数据');
                const parsedData = JSON.parse(savedData);
                
                console.log('保存的数据:', parsedData);
                
                // 合并保存的数据
                if (parsedData.coins !== undefined) {
                    this.playerData.coins = parsedData.coins;
                    console.log('加载金币数量:', this.playerData.coins);
                }
                if (parsedData.achievements) {
                    this.playerData.achievements = parsedData.achievements;
                    console.log('加载已解锁成就:', this.playerData.achievements);
                }
                if (parsedData.unlockedSkins) {
                    this.playerData.unlockedSkins = parsedData.unlockedSkins;
                    console.log('加载已解锁皮肤:', this.playerData.unlockedSkins);
                }
                if (parsedData.stats) {
                    this.playerData.stats = parsedData.stats;
                    console.log('加载统计数据:', this.playerData.stats);
                }
                
                console.log('玩家数据加载完成');
            } else {
                console.log('没有找到保存的玩家数据，使用默认数据');
            }
            
            // 更新成就解锁状态
            this.achievements.forEach(achievement => {
                achievement.unlocked = this.playerData.achievements.includes(achievement.id);
            });
            
        } catch (error) {
            console.error('加载玩家数据失败:', error);
            console.log('使用默认数据');
            // 使用默认数据
            this.resetData();
        }
        
        // 显示最终加载的数据状态
        console.log('最终玩家数据状态:');
        console.log('- 金币数量:', this.playerData.coins);
        console.log('- 已解锁皮肤:', this.playerData.unlockedSkins);
        console.log('- 皮肤价格配置:', this.skinPrices);
    },
    
    // 保存数据
    saveData: function() {
        try {
            localStorage.setItem('playerData', JSON.stringify({
                coins: this.playerData.coins,
                achievements: this.playerData.achievements,
                unlockedSkins: this.playerData.unlockedSkins,
                stats: this.playerData.stats
            }));
            console.log('玩家数据已保存');
        } catch (error) {
            console.error('保存玩家数据失败:', error);
        }
    },
    
    // 重置数据
    resetData: function() {
        this.playerData = {
            coins: 0,
            achievements: [],
            unlockedSkins: ['default'],
            stats: {
                totalGamesPlayed: 0,
                totalWins: 0,
                totalScore: 0,
                highScore: 0,
                totalTimePlayed: 0,
                fastestWinTime: null
            }
        };
        
        this.achievements.forEach(achievement => {
            achievement.unlocked = false;
        });
        
        this.saveData();
        console.log('玩家数据已重置');
    },
    
    // 更新金币显示
    updateCoinDisplay: function() {
        // 更新游戏界面中的金币显示（如果存在）
        const coinElement = document.getElementById('coinDisplay');
        if (coinElement) {
            coinElement.textContent = this.playerData.coins;
        }
        
        // 更新开始屏幕中的金币显示（如果存在）
        const goldCountElement = document.getElementById('goldCount');
        if (goldCountElement) {
            goldCountElement.textContent = this.playerData.coins;
        }
    },
    
    // 根据得分换算金币
    convertScoreToCoins: function(score) {
        // 每10分换算1个金币
        const coinsEarned = Math.floor(score / 10);
        this.addCoins(coinsEarned);
        return coinsEarned;
    },
    
    // 添加金币
    addCoins: function(amount) {
        this.playerData.coins += amount;
        this.updateCoinDisplay();
        this.saveData();
        
        // 显示获得金币的动画或提示
        this.showCoinNotification(amount);
    },
    
    // 显示获得金币的提示
    showCoinNotification: function(amount) {
        if (amount <= 0) return;
        
        // 创建提示元素
        const notification = document.createElement('div');
        notification.className = 'coin-notification';
        notification.textContent = `+${amount} 金币!`;
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        notification.style.color = 'gold';
        notification.style.padding = '10px 20px';
        notification.style.borderRadius = '20px';
        notification.style.fontSize = '18px';
        notification.style.fontWeight = 'bold';
        notification.style.zIndex = '1000';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        
        // 添加金币图标
        const coinIcon = document.createElement('i');
        coinIcon.className = 'fa fa-coins mr-2';
        notification.appendChild(coinIcon);
        
        // 添加到页面
        document.body.appendChild(notification);
        
        // 添加动画
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.5s';
            
            // 移除元素
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 2000);
    },
    
    // 检查皮肤是否已解锁
    isSkinUnlocked: function(skinName) {
        const unlocked = this.playerData.unlockedSkins.includes(skinName);
        console.log(`检查皮肤 ${skinName} 解锁状态: ${unlocked ? '已解锁' : '未解锁'}`);
        console.log(`已解锁皮肤列表: ${this.playerData.unlockedSkins.join(', ')}`);
        return unlocked;
    },
    
    // 解锁皮肤
    unlockSkin: function (skinName) {
        console.log(`尝试解锁皮肤: ${skinName}`);
    
        // 1. 必须存在价格配置（允许价格为 0）
        if (!this.skinPrices.hasOwnProperty(skinName)) {
            console.log(`皮肤 ${skinName} 缺少价格配置`);
            return false;
        }
    
        const price = this.skinPrices[skinName];
        console.log(`皮肤 ${skinName} 价格: ${price} 金币`);
    
        // 2. 已解锁 → 直接返回 true（原代码返回 false 导致 UI 误判）
        if (this.isSkinUnlocked(skinName)) {
            console.log(`皮肤 ${skinName} 已经解锁`);
            return true;
        }
    
        // 3. 金币不足
        if (this.playerData.coins < price) {
            console.log(`金币不足: ${this.playerData.coins} < ${price}`);
            return false;
        }
    
        // 4. 扣除金币
        this.playerData.coins -= price;
        console.log(`扣除金币后: ${this.playerData.coins}`);
    
        // 5. 加入解锁列表
        this.playerData.unlockedSkins.push(skinName);
        console.log(`已解锁皮肤列表: ${this.playerData.unlockedSkins.join(', ')}`);
    
        // 6. 更新 UI（若存在）
        if (typeof this.updateCoinDisplay === "function") {
            this.updateCoinDisplay();
        }
    
        // 7. 保存
        this.saveData();
        console.log(`皮肤 ${skinName} 解锁成功`);
    
        return true;
    },

    
    // 获取皮肤价格
    getSkinPrice: function(skinName) {
        return this.skinPrices[skinName] || 0;
    },
    
    // 更新玩家统计数据
    updateStats: function(gameResult) {
        // 增加游戏次数
        this.playerData.stats.totalGamesPlayed++;
        
        // 增加总得分
        this.playerData.stats.totalScore += gameResult.score;
        
        // 更新最高分
        if (gameResult.score > this.playerData.stats.highScore) {
            this.playerData.stats.highScore = gameResult.score;
        }
        
        // 增加游戏时间
        this.playerData.stats.totalTimePlayed += gameResult.timePlayed;
        
        // 如果获胜
        if (gameResult.win) {
            this.playerData.stats.totalWins++;
            
            // 更新最快获胜时间
            if (gameResult.winTime !== null) {
                if (!this.playerData.stats.fastestWinTime || 
                    gameResult.winTime < this.playerData.stats.fastestWinTime) {
                    this.playerData.stats.fastestWinTime = gameResult.winTime;
                }
            }
        }
        
        // 保存数据
        this.saveData();
        
        // 检查成就解锁
        this.checkAchievements();
    },
    
    // 检查成就解锁
    checkAchievements: function() {
        const newlyUnlocked = [];
        
        this.achievements.forEach(achievement => {
            if (!achievement.unlocked) {
                // 检查成就条件
                let conditionMet = false;
                
                if (achievement.condition) {
                    // 根据成就类型检查不同的条件
                    if (achievement.id === 'collectionist') {
                        conditionMet = achievement.condition(this.playerData);
                    } else {
                        conditionMet = achievement.condition(this.playerData.stats);
                    }
                }
                
                if (conditionMet) {
                    // 解锁成就
                    achievement.unlocked = true;
                    this.playerData.achievements.push(achievement.id);
                    
                    // 添加到新解锁列表
                    newlyUnlocked.push(achievement);
                }
            }
        });
        
        // 如果有新解锁的成就
        if (newlyUnlocked.length > 0) {
            this.handleNewAchievements(newlyUnlocked);
        }
        
        // 保存数据
        this.saveData();
    },
    
    // 处理新解锁的成就
    handleNewAchievements: function(achievements) {
        console.log('新解锁的成就:', achievements);
        
        // 显示成就解锁通知
        achievements.forEach(achievement => {
            this.showAchievementNotification(achievement);
            
            // 发放奖励
            this.addCoins(achievement.reward);
        });
    },
    
    // 显示成就解锁通知
    showAchievementNotification: function(achievement) {
        // 获取或创建通知容器
        let notificationContainer = document.getElementById('achievement-notification-container');
        if (!notificationContainer) {
            notificationContainer = document.createElement('div');
            notificationContainer.id = 'achievement-notification-container';
            notificationContainer.style.position = 'fixed';
            notificationContainer.style.top = '20px';
            notificationContainer.style.right = '20px';
            notificationContainer.style.zIndex = '1000';
            notificationContainer.style.display = 'flex';
            notificationContainer.style.flexDirection = 'column';
            notificationContainer.style.alignItems = 'flex-end';
            notificationContainer.style.gap = '10px';
            document.body.appendChild(notificationContainer);
        }
        
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        notification.style.color = 'white';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '10px';
        notification.style.fontSize = '16px';
        notification.style.fontWeight = 'bold';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        notification.style.width = '300px';
        notification.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        notification.style.transition = 'opacity 0.5s, transform 0.5s';
        
        // 添加成就图标
        const achievementIcon = document.createElement('i');
        achievementIcon.className = 'fa fa-trophy text-yellow-400 mr-3 text-2xl';
        notification.appendChild(achievementIcon);
        
        // 添加成就内容
        const contentDiv = document.createElement('div');
        contentDiv.innerHTML = `
            <div class="font-bold text-lg">成就解锁!</div>
            <div>${achievement.name}</div>
            <div class="text-sm text-gray-300">${achievement.description}</div>
            <div class="text-yellow-400 mt-1">奖励: ${achievement.reward} 金币</div>
        `;
        notification.appendChild(contentDiv);
        
        // 添加到容器
        notificationContainer.appendChild(notification);
        
        // 添加入场动画
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);
        
        // 添加退场动画
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-20px)';
            
            // 移除元素
            setTimeout(() => {
                notificationContainer.removeChild(notification);
                
                // 如果容器为空，移除容器
                if (notificationContainer.children.length === 0) {
                    document.body.removeChild(notificationContainer);
                }
            }, 500);
        }, 5000);
    },
    
    // 获取所有成就
    getAllAchievements: function() {
        return this.achievements;
    },
    
    // 获取已解锁的皮肤
    getUnlockedSkins: function() {
        return this.playerData.unlockedSkins;
    },
    
    // 获取当前金币数量
    getCoinCount: function() {
        return this.playerData.coins;
    },
    
    // 获取玩家统计数据
    getPlayerStats: function() {
        return this.playerData.stats;
    }
};
