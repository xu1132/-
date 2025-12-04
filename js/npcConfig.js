/**
 * NPC配置文件
 * 包含游戏中所有NPC相关的配置参数和功能函数
 */

// NPC配置
const npcConfig = {
    count: 10, // NPC数量
    minSize: 10, // 最小尺寸
    maxSize: 40, // 最大尺寸（支持第二关的40大小）
    minSpeed: 1.5, // 最小速度
    maxSpeed: 2.5, // 最大速度
    color: '#F59E0B', // 默认颜色（黄色）
    
    // 预设NPC大小配置 - 可以按照指定大小生成NPC
    presetSizes: [
        { size: 15, count: 45, spawnTime: 0 },  // 生成45个大小为15的NPC，立即生成
        { size: 20, count: 2, spawnTime: 0 },  // 生成2个大小为20的NPC，立即生成
        { size: 25, count: 1, spawnTime: 0 }   // 生成1个大小为25的NPC，立即生成
        // 注意：如果设置了presetSizes，将优先使用预设大小，剩余的用随机大小补足
    ],
    
    // 给不同大小的NPC配置颜色
    colors: [
        { minSize: 5, maxSize: 9, color: '#3B82F6' },     // 微型NPC（原食物）- 蓝色
        { minSize: 10, maxSize: 15, color: '#10B981' },  // 小NPC - 绿色
        { minSize: 16, maxSize: 25, color: '#F59E0B' },  // 中NPC - 黄色
        { minSize: 26, maxSize: 35, color: '#EC4899'},  // 大NPC - 粉色
        { minSize: 36, maxSize: 65, color: '#8B5CF6' },  // 超大NPC - 紫色
        { minSize: 66, maxSize: 200, color: '#EF4444' }   // 巨型NPC - 红色
    ],
    detectionRadius: 250, // 检测半径
    avoidanceFactor: 1.5, // 躲避因子
    pursuitFactor: 1.2, // 追击因子
    wallAvoidanceFactor: 2.0, // 墙壁躲避因子
    wallDetectionDistance: 100, // 墙壁检测距离
    randomMoveFactor: 0.2, // 随机移动因子
    updateInterval: 100, // 更新间隔（毫秒）
};

// NPC相关功能函数
npcConfig.functions = {
    // 生成NPC
    generateNPCs: function() {
        gameState.npcs = [];
        
        // 首先检查是否有当前关卡的配置
        let npcCount = gameConfig.npcCount;
        let presetSizes = npcConfig.presetSizes;
        let spawnConfig = null;
        
        // 如果有当前关卡配置，使用关卡特定的NPC配置
        if (gameState.currentLevel && gameConfig.levels) {
            const currentLevelConfig = gameConfig.levels.find(level => level.level === gameState.currentLevel);
            if (currentLevelConfig) {
                if (currentLevelConfig.npcSpawnConfig) {
                    spawnConfig = currentLevelConfig.npcSpawnConfig;
                } else if (currentLevelConfig.npcPresetSizes) {
                    presetSizes = currentLevelConfig.npcPresetSizes;
                    
                    // 计算关卡预设的NPC总数
                    npcCount = 0;
                    for (const preset of presetSizes) {
                        npcCount += preset.count;
                    }
                }
            }
        }
        
        // 如果有生成配置，使用定时生成方式
        if (spawnConfig && spawnConfig.length > 0) {
            this.scheduleNPCSpawning(spawnConfig);
        } else {
            // 否则使用传统的立即生成方式
            this.generateNPCsImmediately(presetSizes, npcCount);
        }
    },
    
    // 立即生成所有NPC（传统方式）
    generateNPCsImmediately: function(presetSizes, npcCount) {
        // 检查是否有预设大小配置
        if (presetSizes && presetSizes.length > 0) {
            let presetCount = 0;
            
            // 首先生成预设大小的NPC
            for (const preset of presetSizes) {
                for (let i = 0; i < preset.count; i++) {
                    if (presetCount < npcCount) {
                        this.addNPC(preset.size);
                        presetCount++;
                    }
                }
            }
            
            // 如果预设数量不足，用随机大小补足
            for (let i = presetCount; i < npcCount; i++) {
                this.addNPC();
            }
        } else {
            // 没有预设配置，全部随机生成
            for (let i = 0; i < npcCount; i++) {
                this.addNPC();
            }
        }
    },
    
    // 定时生成NPC
    scheduleNPCSpawning: function(spawnConfig) {
        const currentTime = Date.now() - gameState.startTime;
        
        spawnConfig.forEach(config => {
            const { size, count, spawnTime, interval } = config;
            
            // 如果生成时间已过，立即生成
            if (spawnTime <= currentTime) {
                this.generateNPCBatch(size, count, interval);
            } else {
                // 否则设置定时器
                const timer = setTimeout(() => {
                    this.generateNPCBatch(size, count, interval);
                }, spawnTime);
                
                gameState.npcSpawnTimers.push(timer);
            }
        });
    },
    
    // 生成一批NPC
    generateNPCBatch: function(size, count, interval) {
        let generatedCount = 0;
        
        const generateOne = () => {
            if (generatedCount < count && !gameState.isGameOver) {
                this.addNPC(size);
                generatedCount++;
                
                // 如果还有剩余数量且需要间隔生成，设置下一个生成定时器
                if (generatedCount < count && interval > 0) {
                    const timer = setTimeout(generateOne, interval);
                    gameState.npcSpawnTimers.push(timer);
                }
            }
        };
        
        // 开始生成第一个NPC
        generateOne();
    },
    
    // 添加一个NPC（可选大小参数）
    addNPC: function(size = null) {
        const config = npcConfig;
        
        // 如果未提供size参数，则随机生成大小
        if (size === null) {
            size = Math.floor(Math.random() * (config.maxSize - config.minSize + 1)) + config.minSize;
        } else {
            // 直接使用关卡预设的大小，不进行范围限制
            size = size;
        }
        
        // 修改机制：球越大速度越快
        // 基础速度范围 * (相对大小)
        const baseSpeed = Math.random() * (config.maxSpeed - config.minSpeed) + config.minSpeed;
        const sizeRatio = (size - config.minSize) / (config.maxSize - config.minSize); // 0-1
        const speed = baseSpeed * (1 + sizeRatio); // 1x-2x速度范围
        
        // 确保NPC不会生成在玩家身上或其他NPC身上
        let x, y;
        let isColliding = true;
        const borderSize = mapConfig.borderSize;
        
        while (isColliding) {
            // 在整个地图范围内生成NPC，避开边界
            x = Math.floor(Math.random() * (mapConfig.width - borderSize * 2 - size * 2)) + borderSize + size;
            y = Math.floor(Math.random() * (mapConfig.height - borderSize * 2 - size * 2)) + borderSize + size;
            
            // 检查是否与玩家碰撞
            const dxPlayer = x - gameState.player.x;
            const dyPlayer = y - gameState.player.y;
            const distancePlayer = Math.sqrt(dxPlayer * dxPlayer + dyPlayer * dyPlayer);
            
            // 检查是否与其他NPC碰撞
            let collidingWithNPC = false;
            for (const npc of gameState.npcs) {
                const dxNPC = x - npc.x;
                const dyNPC = y - npc.y;
                const distanceNPC = Math.sqrt(dxNPC * dxNPC + dyNPC * dyNPC);
                
                if (distanceNPC < npc.size + size) {
                    collidingWithNPC = true;
                    break;
                }
            }
            
            if (distancePlayer > gameState.player.size + size && !collidingWithNPC) {
                isColliding = false;
            }
        }
        
        // 根据大小确定NPC颜色
        let color = config.color;
        for (const colorConfig of config.colors) {
            if (size >= colorConfig.minSize && size <= colorConfig.maxSize) {
                color = colorConfig.color;
                break;
            }
        }
        
        gameState.npcs.push({
            x: x,
            y: y,
            size: size,
            speed: speed,
            color: color,
            vx: 0,
            vy: 0,
            targetX: x,
            targetY: y,
            state: 'wandering', // wandering, pursuing, avoiding
            lastUpdateTime: 0
        });
    },
    
    // 生成微型NPC（替代原来的食物）
    
    
    // 更新所有NPC
    updateNPCs: function() {
        const currentTime = Date.now();
        const config = npcConfig;
        const difficulty = gameConfig.difficulty[gameState.currentDifficulty];
        const speedMultiplier = difficulty.npcSpeedMultiplier;
        
        // 检查是否需要更新NPC
        if (currentTime - gameState.npcUpdateTime < config.updateInterval) {
            // 移动NPC（即使不更新AI状态，也要继续移动）
            for (const npc of gameState.npcs) {
                this.moveNPC(npc, speedMultiplier);
            }
            return;
        }
        
        gameState.npcUpdateTime = currentTime;
        
        // 更新每个NPC的AI状态和移动
        for (const npc of gameState.npcs) {
            // 更新NPC状态
            this.updateNPCState(npc, currentTime);
            
            // 移动NPC
            this.moveNPC(npc, speedMultiplier);
        }
        
        // 检查NPC之间的碰撞
        this.checkNPCCollisions();
    },
    
    // 更新单个NPC的状态
    updateNPCState: function(npc, currentTime) {
        const config = npcConfig;
        let closestThreat = null;
        let closestPrey = null;
        let minThreatDistance = Infinity;
        let minPreyDistance = Infinity;
        
        // 1. 检测威胁（比自己大的球）- 修改：优先躲避大球
        // 收集所有威胁
        const threats = [];
        
        // 检测玩家
        const dxPlayer = npc.x - gameState.player.x;
        const dyPlayer = npc.y - gameState.player.y;
        const distancePlayer = Math.sqrt(dxPlayer * dxPlayer + dyPlayer * dyPlayer);
        
        if (gameState.player.size > npc.size * 1.1 && distancePlayer < config.detectionRadius) {
            threats.push({
                target: gameState.player,
                distance: distancePlayer,
                size: gameState.player.size
            });
        }
        
        // 检测其他NPC
        for (const otherNpc of gameState.npcs) {
            if (otherNpc === npc) continue;
            
            const dx = npc.x - otherNpc.x;
            const dy = npc.y - otherNpc.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // 如果其他NPC比自己大，且在检测范围内
            if (otherNpc.size > npc.size * 1.1 && distance < config.detectionRadius) {
                threats.push({
                    target: otherNpc,
                    distance: distance,
                    size: otherNpc.size
                });
            }
        }
        
        // 规则1：视野范围内存在多个球时优先躲避大球
        // 排序威胁：先按大小（大的在前），再按距离（近的在前）
        threats.sort((a, b) => {
            // 首先按大小排序，大的威胁在前
            if (b.size !== a.size) {
                return b.size - a.size;
            }
            // 如果大小相同，按距离排序，近的在前
            return a.distance - b.distance;
        });
        
        // 选择最大的威胁
        if (threats.length > 0) {
            closestThreat = threats[0].target;
            minThreatDistance = threats[0].distance;
        }
        
        // 2. 检测猎物（比自己小的球）- 修改：优先追击更大的小球
        // 收集所有猎物
        const preys = [];
        
        // 检测玩家
        if (gameState.player.size < npc.size * 0.9 && distancePlayer < config.detectionRadius) {
            preys.push({
                target: gameState.player,
                distance: distancePlayer,
                size: gameState.player.size
            });
        }
        
        // 检测其他NPC
        for (const otherNpc of gameState.npcs) {
            if (otherNpc === npc) continue;
            
            const dx = npc.x - otherNpc.x;
            const dy = npc.y - otherNpc.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // 如果其他NPC比自己小，且在检测范围内
            if (otherNpc.size < npc.size * 0.9 && distance < config.detectionRadius) {
                preys.push({
                    target: otherNpc,
                    distance: distance,
                    size: otherNpc.size
                });
            }
        }
        
        // 规则2：视野范围内没有大球，若存在多个小球优先追击更大的小球
        // 排序猎物：先按大小（大的在前），再按距离（近的在前）
        preys.sort((a, b) => {
            // 首先按大小排序，大的猎物在前（优先追击更大的小球）
            if (b.size !== a.size) {
                return b.size - a.size;
            }
            // 如果大小相同，按距离排序，近的在前
            return a.distance - b.distance;
        });
        
        // 选择最大的猎物
        if (preys.length > 0) {
            closestPrey = preys[0].target;
            minPreyDistance = preys[0].distance;
        }
        
        // 4. 确定NPC状态和目标
        // 优先级：躲避威胁 > 追击猎物 > 随机漫游
        if (closestThreat) {
            // 躲避威胁
            npc.state = 'avoiding';
            
            // 计算躲避方向（远离威胁）
            const dx = npc.x - closestThreat.x;
            const dy = npc.y - closestThreat.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // 如果距离太近，增加躲避强度
            let avoidanceStrength = config.avoidanceFactor;
            if (distance < npc.size + closestThreat.size + 50) {
                avoidanceStrength *= 2;
            }
            
            // 设置目标位置（远离威胁）
            const angle = Math.atan2(dy, dx);
            const targetDistance = Math.min(config.detectionRadius / 2, distance + 100);
            
            npc.targetX = npc.x + Math.cos(angle) * targetDistance * avoidanceStrength;
            npc.targetY = npc.y + Math.sin(angle) * targetDistance * avoidanceStrength;
            
            // 确保目标位置在地图边界内
            npc.targetX = Math.max(mapConfig.borderSize + npc.size, Math.min(mapConfig.width - mapConfig.borderSize - npc.size, npc.targetX));
            npc.targetY = Math.max(mapConfig.borderSize + npc.size, Math.min(mapConfig.height - mapConfig.borderSize - npc.size, npc.targetY));
        } else if (closestPrey) {
            // 追击猎物（微型NPC不追击）
            npc.state = 'pursuing';
            
            // 计算追击方向（朝向猎物）
            const dx = closestPrey.x - npc.x;
            const dy = closestPrey.y - npc.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // 设置目标位置（朝向猎物）
            const angle = Math.atan2(dy, dx);
            const targetDistance = Math.min(distance, config.detectionRadius / 2);
            
            npc.targetX = npc.x + Math.cos(angle) * targetDistance * config.pursuitFactor;
            npc.targetY = npc.y + Math.sin(angle) * targetDistance * config.pursuitFactor;
        } else {
            // 随机漫游
            npc.state = 'wandering';
            
            // 如果已经到达目标位置，设置新的随机目标
            const dx = npc.targetX - npc.x;
            const dy = npc.targetY - npc.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            const updateInterval = 3000;
            if (distance < 50 || currentTime - npc.lastUpdateTime > updateInterval) {
                // 随机设置新目标
                const borderSize = mapConfig.borderSize;
                npc.targetX = Math.floor(Math.random() * (mapConfig.width - borderSize * 2 - npc.size * 2)) + borderSize + npc.size;
                npc.targetY = Math.floor(Math.random() * (mapConfig.height - borderSize * 2 - npc.size * 2)) + borderSize + npc.size;
                npc.lastUpdateTime = currentTime;
            }
        }
    },
    
    // 移动单个NPC
    moveNPC: function(npc, speedMultiplier) {
        const config = npcConfig;
        const borderSize = mapConfig.borderSize;
        
        // 计算到目标的方向
        let dx = npc.targetX - npc.x;
        let dy = npc.targetY - npc.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        // 添加随机偏移，使移动更自然
        if (npc.state === 'wandering') {
            const randomFactor = config.randomMoveFactor;
            dx += (Math.random() - 0.5) * randomFactor * npc.speed;
            dy += (Math.random() - 0.5) * randomFactor * npc.speed;
            distance = Math.sqrt(dx * dx + dy * dy);
        }
        
        // 计算速度
        let speed = npc.speed * speedMultiplier;
        
        // 如果距离目标很近，降低速度
        if (distance < 100) {
            speed *= distance / 100;
        }
        
        // 归一化方向向量
        if (distance > 0) {
            dx /= distance;
            dy /= distance;
        }
        
        // 添加墙壁躲避
        // 检查是否靠近左边界
        if (npc.x < borderSize + config.wallDetectionDistance) {
            dx += (borderSize + config.wallDetectionDistance - npc.x) / config.wallDetectionDistance * config.wallAvoidanceFactor;
        }
        // 检查是否靠近右边界
        if (npc.x > mapConfig.width - borderSize - config.wallDetectionDistance) {
            dx -= (npc.x - (mapConfig.width - borderSize - config.wallDetectionDistance)) / config.wallDetectionDistance * config.wallAvoidanceFactor;
        }
        // 检查是否靠近上边界
        if (npc.y < borderSize + config.wallDetectionDistance) {
            dy += (borderSize + config.wallDetectionDistance - npc.y) / config.wallDetectionDistance * config.wallAvoidanceFactor;
        }
        // 检查是否靠近下边界
        if (npc.y > mapConfig.height - borderSize - config.wallDetectionDistance) {
            dy -= (npc.y - (mapConfig.height - borderSize - config.wallDetectionDistance)) / config.wallDetectionDistance * config.wallAvoidanceFactor;
        }
        
        // 重新归一化方向向量
        distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 0) {
            dx /= distance;
            dy /= distance;
        }
        
        // 更新速度
        npc.vx = dx * speed;
        npc.vy = dy * speed;
        
        // 更新位置
        npc.x += npc.vx;
        npc.y += npc.vy;
        
        // 边界检查
        const minX = borderSize + npc.size;
        const maxX = mapConfig.width - borderSize - npc.size;
        const minY = borderSize + npc.size;
        const maxY = mapConfig.height - borderSize - npc.size;
        
        if (npc.x < minX) {
            npc.x = minX;
            // 碰到边界时改变方向
            npc.targetX = npc.x + 100;
        }
        if (npc.x > maxX) {
            npc.x = maxX;
            // 碰到边界时改变方向
            npc.targetX = npc.x - 100;
        }
        if (npc.y < minY) {
            npc.y = minY;
            // 碰到边界时改变方向
            npc.targetY = npc.y + 100;
        }
        if (npc.y > maxY) {
            npc.y = maxY;
            // 碰到边界时改变方向
            npc.targetY = npc.y - 100;
        }
    },
    
    // 检查NPC之间的碰撞
    checkNPCCollisions: function() {
        for (let i = 0; i < gameState.npcs.length; i++) {
            const npc1 = gameState.npcs[i];
            
            // 检查NPC与玩家的碰撞
            const dxPlayer = npc1.x - gameState.player.x;
            const dyPlayer = npc1.y - gameState.player.y;
            const distancePlayer = Math.sqrt(dxPlayer * dxPlayer + dyPlayer * dyPlayer);
            
            // 如果NPC比玩家大，玩家被吃掉
            if (npc1.size > gameState.player.size * 1.1 && distancePlayer < npc1.size + gameState.player.size) {
                endGame(false, 'playerEaten');
                return;
            }
            // 如果玩家比NPC大，NPC被吃掉
            else if (gameState.player.size > npc1.size * 1.1 && distancePlayer < gameState.player.size + npc1.size) {
                // 增加分数
                gameState.score += Math.floor(npc1.size * 5);
                document.getElementById('score').textContent = gameState.score;
                
                // 增加玩家大小（降低增长速度）
                const difficulty = gameConfig.difficulty[gameState.currentDifficulty];
                gameState.player.size += (npc1.size * 0.1) * difficulty.growthRate;
                
                // 修改机制：球越大速度越快（降低速度增长）
                // 基础速度 * (1 + 0.5 * (当前大小 / 初始大小 - 1))
                gameState.player.speed = gameConfig.initialPlayerSpeed * (1 + 0.5 * (gameState.player.size / gameConfig.initialPlayerSize - 1));
                
                // 移除NPC
                gameState.npcs.splice(i, 1);
                
                // 播放吃食物音效
                audioConfig.functions.playEatSound();
                
                continue;
            }
            
            // 检查NPC之间的碰撞
            for (let j = i + 1; j < gameState.npcs.length; j++) {
                const npc2 = gameState.npcs[j];
                
                const dx = npc1.x - npc2.x;
                const dy = npc1.y - npc2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // 如果两个NPC碰撞
                if (distance < npc1.size + npc2.size) {
                    // 较大的NPC吃掉较小的NPC
                    if (npc1.size > npc2.size * 1.1) {
                        // NPC1吃掉NPC2（降低增长速度）
                        npc1.size += npc2.size * 0.1;
                        
                        // 修改机制：球越大速度越快（降低速度增长）
                        // 基础速度范围 * (1 + 0.5 * 相对大小)
                        const config = npcConfig;
                        const baseSpeed = Math.random() * (config.maxSpeed - config.minSpeed) + config.minSpeed;
                        const sizeRatio = (npc1.size - config.minSize) / (config.maxSize - config.minSize); // 0-1
                        npc1.speed = baseSpeed * (1 + 0.5 * sizeRatio); // 1x-1.5x速度范围
                        
                        // 移除NPC2
                        gameState.npcs.splice(j, 1);
                        j--; // 调整索引
                        
                    } else if (npc2.size > npc1.size * 1.1) {
                        // NPC2吃掉NPC1（降低增长速度）
                        npc2.size += npc1.size * 0.1;
                        
                        // 修改机制：球越大速度越快（降低速度增长）
                        // 基础速度范围 * (1 + 0.5 * 相对大小)
                        const config = npcConfig;
                        const baseSpeed = Math.random() * (config.maxSpeed - config.minSpeed) + config.minSpeed;
                        const sizeRatio = (npc2.size - config.minSize) / (config.maxSize - config.minSize); // 0-1
                        npc2.speed = baseSpeed * (1 + 0.5 * sizeRatio); // 1x-1.5x速度范围
                        
                        // 移除NPC1
                        gameState.npcs.splice(i, 1);
                        i--; // 调整索引
                        break; // 跳出循环，因为NPC1已被移除
                    } else {
                        // 大小相近，互相推开
                        const angle = Math.atan2(dy, dx);
                        const pushForce = 5;
                        
                        npc1.x += Math.cos(angle) * pushForce;
                        npc1.y += Math.sin(angle) * pushForce;
                        npc2.x -= Math.cos(angle) * pushForce;
                        npc2.y -= Math.sin(angle) * pushForce;
                        
                        // 改变目标方向
                        npc1.targetX = npc1.x + Math.cos(angle) * 100;
                        npc1.targetY = npc1.y + Math.sin(angle) * 100;
                        npc2.targetX = npc2.x - Math.cos(angle) * 100;
                        npc2.targetY = npc2.y - Math.sin(angle) * 100;
                    }
                }
            }
        }
    }
};