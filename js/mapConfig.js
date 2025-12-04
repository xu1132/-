/**
 * 地图配置文件
 * 包含游戏中所有地图相关的配置参数和功能函数
 */

// 地图皮肤配置
const mapSkins = {
    // 默认皮肤
    default: {
        name: '默认皮肤',
        borderColor: '#2D3748',
        backgroundColor: '#0F172A',
        gridColor: 'rgba(255, 255, 255, 0.05)',
        drawMap: function(ctx, width, height) {
            // 绘制背景
            ctx.fillStyle = this.backgroundColor;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 50;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 海洋皮肤
    ocean: {
        name: '海洋世界',
        borderColor: '#1A365D',
        backgroundColor: '#0A2463',
        gridColor: 'rgba(96, 165, 250, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制渐变背景
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#0A2463');
            gradient.addColorStop(0.5, '#1E3A8A');
            gradient.addColorStop(1, '#0A2463');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制波浪效果
            this.drawWaves(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawWaves: function(ctx, width, height) {
            ctx.strokeStyle = 'rgba(96, 165, 250, 0.2)';
            ctx.lineWidth = 2;
            
            const waveCount = 5;
            const waveHeight = height / waveCount;
            
            for (let i = 0; i < waveCount; i++) {
                ctx.beginPath();
                ctx.moveTo(0, i * waveHeight + Math.sin(Date.now() * 0.001 + i) * 10);
                
                for (let x = 0; x < width; x += 20) {
                    const y = i * waveHeight + Math.sin(x * 0.05 + Date.now() * 0.001 + i) * 10;
                    ctx.lineTo(x, y);
                }
                
                ctx.stroke();
            }
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 60;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 森林皮肤
    forest: {
        name: '森林秘境',
        borderColor: '#2C5F2D',
        backgroundColor: '#597D62',
        gridColor: 'rgba(190, 219, 176, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制渐变背景
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#597D62');
            gradient.addColorStop(1, '#2C5F2D');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制树木
            this.drawTrees(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawTrees: function(ctx, width, height) {
            // 静态绘制树木（使用固定种子生成一致的树木位置）
            const treeCount = 30;
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(12345); // 使用固定种子
            
            for (let i = 0; i < treeCount; i++) {
                const x = random() * width;
                const y = random() * height;
                const size = 50 + random() * 100;
                
                // 树干
                ctx.fillStyle = '#8B4513';
                ctx.fillRect(x - 5, y, 10, size * 0.4);
                
                // 树叶
                ctx.fillStyle = '#2C5F2D';
                ctx.beginPath();
                ctx.moveTo(x, y - size * 0.6);
                ctx.lineTo(x - size * 0.5, y);
                ctx.lineTo(x + size * 0.5, y);
                ctx.closePath();
                ctx.fill();
                
                ctx.beginPath();
                ctx.moveTo(x, y - size * 0.3);
                ctx.lineTo(x - size * 0.4, y + size * 0.2);
                ctx.lineTo(x + size * 0.4, y + size * 0.2);
                ctx.closePath();
                ctx.fill();
            }
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 50;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 沙漠皮肤
    desert: {
        name: '沙漠绿洲',
        borderColor: '#8B7D3F',
        backgroundColor: '#E6D2AA',
        gridColor: 'rgba(139, 125, 63, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制渐变背景
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#F5DEB3');
            gradient.addColorStop(1, '#E6D2AA');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制沙丘
            this.drawDunes(ctx, width, height);
            
            // 绘制绿洲
            this.drawOasis(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawDunes: function(ctx, width, height) {
            // 绘制沙丘（静态版本，使用固定种子生成一致的沙丘位置）
            ctx.fillStyle = '#F5DEB3';
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(67890); // 使用固定种子
            
            for (let i = 0; i < 10; i++) {
                const x = random() * width;
                const y = random() * height;
                const size = 100 + random() * 200;
                
                ctx.beginPath();
                ctx.ellipse(x, y, size, size * 0.3, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            
            // 绘制沙粒（使用相同种子但不同偏移）
            const sandRandom = pseudoRandom(67890 + 1); // 使用不同偏移的相同种子
            
            ctx.fillStyle = '#DEB887';
            
            for (let i = 0; i < 100; i++) {
                const x = sandRandom() * width;
                const y = sandRandom() * height;
                const size = 1 + sandRandom() * 3;
                
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawOasis: function(ctx, width, height) {
            // 绘制绿洲
            const centerX = width / 2;
            const centerY = height / 2;
            const oasisSize = 300;
            
            // 水
            ctx.fillStyle = '#4682B4';
            ctx.beginPath();
            ctx.arc(centerX, centerY, oasisSize * 0.4, 0, Math.PI * 2);
            ctx.fill();
            
            // 沙滩
            ctx.fillStyle = '#DEB887';
            ctx.beginPath();
            ctx.arc(centerX, centerY, oasisSize * 0.5, 0, Math.PI * 2);
            ctx.fill();
            
            // 棕榈树
            const palmCount = 8;
            
            for (let i = 0; i < palmCount; i++) {
                const angle = (i / palmCount) * Math.PI * 2;
                const distance = oasisSize * 0.45;
                const x = centerX + Math.cos(angle) * distance;
                const y = centerY + Math.sin(angle) * distance;
                const size = 30 + Math.random() * 20;
                
                // 树干
                ctx.fillStyle = '#8B4513';
                ctx.fillRect(x - 3, y, 6, size * 0.6);
                
                // 树叶
                ctx.fillStyle = '#228B22';
                ctx.beginPath();
                ctx.moveTo(x, y - size * 0.4);
                ctx.lineTo(x - size * 0.3, y);
                ctx.lineTo(x + size * 0.3, y);
                ctx.closePath();
                ctx.fill();
                
                ctx.beginPath();
                ctx.moveTo(x, y - size * 0.2);
                ctx.lineTo(x - size * 0.25, y + size * 0.2);
                ctx.lineTo(x + size * 0.25, y + size * 0.2);
                ctx.closePath();
                ctx.fill();
            }
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 60;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 太空皮肤
    space: {
        name: '太空探险',
        borderColor: '#1A1A2E',
        backgroundColor: '#0F0F1A',
        gridColor: 'rgba(100, 100, 255, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制背景
            ctx.fillStyle = this.backgroundColor;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制星星
            this.drawStars(ctx, width, height);
            
            // 绘制星云
            this.drawNebula(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawStars: function(ctx, width, height) {
            // 绘制星星（静态版本，使用固定种子生成一致的星星位置）
            const starCount = 200;
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(13579); // 使用固定种子
            
            for (let i = 0; i < starCount; i++) {
                const x = random() * width;
                const y = random() * height;
                const size = random() * 2;
                const opacity = random() * 0.8 + 0.2;
                
                ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawNebula: function(ctx, width, height) {
            // 绘制星云
            const gradient1 = ctx.createRadialGradient(
                width * 0.3, height * 0.3, 50,
                width * 0.3, height * 0.3, 300
            );
            gradient1.addColorStop(0, 'rgba(100, 100, 255, 0.2)');
            gradient1.addColorStop(1, 'rgba(100, 100, 255, 0)');
            
            ctx.fillStyle = gradient1;
            ctx.beginPath();
            ctx.arc(width * 0.3, height * 0.3, 300, 0, Math.PI * 2);
            ctx.fill();
            
            const gradient2 = ctx.createRadialGradient(
                width * 0.7, height * 0.7, 50,
                width * 0.7, height * 0.7, 250
            );
            gradient2.addColorStop(0, 'rgba(255, 100, 255, 0.2)');
            gradient2.addColorStop(1, 'rgba(255, 100, 255, 0)');
            
            ctx.fillStyle = gradient2;
            ctx.beginPath();
            ctx.arc(width * 0.7, height * 0.7, 250, 0, Math.PI * 2);
            ctx.fill();
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 80;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 天空皮肤
    sky: {
        name: '天空之城',
        borderColor: '#87CEEB',
        backgroundColor: '#87CEEB',
        gridColor: 'rgba(255, 255, 255, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制渐变背景（天空）
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#87CEEB'); // 浅蓝色（天空上部）
            gradient.addColorStop(1, '#E0F7FA'); // 更浅的蓝色（天空下部）
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制太阳
            this.drawSun(ctx, width, height);
            
            // 绘制云朵
            this.drawClouds(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawSun: function(ctx, width, height) {
            // 绘制太阳
            const sunX = width * 0.8;
            const sunY = height * 0.2;
            const sunSize = 80;
            
            // 太阳光晕
            const sunGradient = ctx.createRadialGradient(
                sunX, sunY, sunSize * 0.5,
                sunX, sunY, sunSize * 1.5
            );
            sunGradient.addColorStop(0, 'rgba(255, 255, 0, 0.8)');
            sunGradient.addColorStop(1, 'rgba(255, 255, 0, 0)');
            
            ctx.fillStyle = sunGradient;
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunSize * 1.5, 0, Math.PI * 2);
            ctx.fill();
            
            // 太阳本体
            ctx.fillStyle = '#FFEB3B';
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunSize * 0.5, 0, Math.PI * 2);
            ctx.fill();
        },
        drawClouds: function(ctx, width, height) {
            // 绘制静态云朵（使用固定种子生成一致的云朵位置）
            const cloudCount = 8;
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(97531); // 使用固定种子
            
            for (let i = 0; i < cloudCount; i++) {
                const x = random() * width;
                const y = random() * height * 0.6; // 云朵只出现在上半部分
                const size = 50 + random() * 100;
                const opacity = 0.7 + random() * 0.3;
                
                this.drawCloud(ctx, x, y, size, opacity);
            }
        },
        drawCloud: function(ctx, x, y, size, opacity) {
            // 绘制一朵云
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
            
            // 云朵由多个圆形组成
            const circleCount = 5;
            const baseRadius = size * 0.3;
            
            for (let i = 0; i < circleCount; i++) {
                const offsetX = (i - 2) * baseRadius * 0.6;
                const offsetY = (Math.abs(i - 2) - 1) * baseRadius * 0.3;
                const radius = baseRadius * (1 - Math.abs(i - 2) * 0.1);
                
                ctx.beginPath();
                ctx.arc(x + offsetX, y + offsetY, radius, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 60;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 火山皮肤
    volcano: {
        name: '火山地带',
        borderColor: '#5D12D2',
        backgroundColor: '#1A0B2E',
        gridColor: 'rgba(255, 100, 100, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制渐变背景
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#1A0B2E');
            gradient.addColorStop(1, '#5D12D2');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制火山
            this.drawVolcanoes(ctx, width, height);
            
            // 绘制熔岩流
            this.drawLavaFlows(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawVolcanoes: function(ctx, width, height) {
            // 绘制火山（静态版本，使用固定种子生成一致的火山大小）
            const volcanoCount = 3;
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(24680); // 使用固定种子
            
            for (let i = 0; i < volcanoCount; i++) {
                const x = width * (0.25 + i * 0.25);
                const y = height * 0.7;
                const size = 100 + random() * 150;
                
                // 火山锥
                ctx.fillStyle = '#3E2723';
                ctx.beginPath();
                ctx.moveTo(x, y - size * 0.8);
                ctx.lineTo(x - size, y);
                ctx.lineTo(x + size, y);
                ctx.closePath();
                ctx.fill();
                
                // 火山口
                ctx.fillStyle = '#FF5722';
                ctx.beginPath();
                ctx.arc(x, y - size * 0.8, size * 0.2, 0, Math.PI * 2);
                ctx.fill();
                
                // 火山烟雾
                const smokeSize = size * 0.3;
                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.beginPath();
                ctx.arc(x, y - size * 0.8 - smokeSize, smokeSize, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
                ctx.beginPath();
                ctx.arc(x + smokeSize * 0.3, y - size * 0.8 - smokeSize * 1.3, smokeSize * 0.7, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.beginPath();
                ctx.arc(x - smokeSize * 0.2, y - size * 0.8 - smokeSize * 1.6, smokeSize * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawLavaFlows: function(ctx, width, height) {
            // 绘制熔岩流（静态版本，使用固定种子生成一致的熔岩流位置）
            const lavaCount = 5;
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(24680 + 1); // 使用不同偏移的相同种子
            
            for (let i = 0; i < lavaCount; i++) {
                const x = random() * width;
                const y = height * 0.7 + random() * height * 0.2;
                const lavaWidth = 20 + random() * 40;
                const lavaHeight = 100 + random() * 200;
                
                const gradient = ctx.createLinearGradient(x, y, x, y + lavaHeight);
                gradient.addColorStop(0, '#FF5722');
                gradient.addColorStop(0.5, '#FF9800');
                gradient.addColorStop(1, '#FF5722');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.ellipse(x, y + lavaHeight / 2, lavaWidth, lavaHeight / 2, 0, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 70;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 天空皮肤
    sky: {
        name: '天空之城',
        borderColor: '#4A90E2',
        backgroundColor: '#87CEEB',
        gridColor: 'rgba(255, 255, 255, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制渐变背景
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#87CEEB');
            gradient.addColorStop(0.5, '#B0E0E6');
            gradient.addColorStop(1, '#E0F7FA');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            // 绘制太阳
            this.drawSun(ctx, width, height);
            
            // 绘制云朵
            this.drawClouds(ctx, width, height);
            
            // 绘制网格
            this.drawGrid(ctx, width, height);
        },
        drawSun: function(ctx, width, height) {
            // 绘制太阳
            const sunX = width * 0.8;
            const sunY = height * 0.2;
            const sunSize = 80;
            
            // 太阳光晕
            const sunGlow = ctx.createRadialGradient(
                sunX, sunY, sunSize * 0.5,
                sunX, sunY, sunSize * 1.5
            );
            sunGlow.addColorStop(0, 'rgba(255, 255, 0, 0.3)');
            sunGlow.addColorStop(1, 'rgba(255, 255, 0, 0)');
            
            ctx.fillStyle = sunGlow;
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunSize * 1.5, 0, Math.PI * 2);
            ctx.fill();
            
            // 太阳本体
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunSize, 0, Math.PI * 2);
            ctx.fill();
        },
        drawClouds: function(ctx, width, height) {
            // 绘制云朵（静态版本，使用固定种子生成一致的云朵位置）
            const cloudCount = 15;
            
            // 使用固定种子的伪随机数生成器
            function pseudoRandom(seed) {
                let m_w = seed;
                let m_z = 987654321;
                const mask = 0xffffffff;
                
                return function() {
                    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
                    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
                    let result = ((m_z << 16) + m_w) & mask;
                    result /= 4294967296;
                    return result + 0.5;
                }
            }
            
            const random = pseudoRandom(98765); // 使用固定种子
            
            for (let i = 0; i < cloudCount; i++) {
                const x = random() * width;
                const y = random() * height * 0.6; // 云朵主要在画面上半部分
                const size = 50 + random() * 150;
                const opacity = 0.6 + random() * 0.4;
                
                this.drawCloud(ctx, x, y, size, opacity);
            }
        },
        drawCloud: function(ctx, x, y, size, opacity) {
            // 绘制单个云朵
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
            
            // 云朵由多个圆形组成
            const circleCount = 3 + Math.floor(Math.random() * 3);
            const baseRadius = size * 0.3;
            
            for (let i = 0; i < circleCount; i++) {
                const circleX = x + (i - circleCount / 2) * baseRadius * 0.8;
                const circleY = y + (Math.random() - 0.5) * baseRadius * 0.5;
                const circleRadius = baseRadius * (0.8 + Math.random() * 0.4);
                
                ctx.beginPath();
                ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawGrid: function(ctx, width, height) {
            const gridSize = 60;
            ctx.strokeStyle = this.gridColor;
            ctx.lineWidth = 1;
            
            // 绘制垂直线
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            
            // 绘制水平线
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
    },
    // 足球场皮肤
    football: {
        name: '足球场',
        borderColor: '#228B22',
        backgroundColor: '#006400',
        gridColor: 'rgba(255, 255, 255, 0.1)',
        drawMap: function(ctx, width, height) {
            // 绘制草地背景
            this.drawGrassBackground(ctx, width, height);
            
            // 绘制场地边界
            this.drawFieldBoundaries(ctx, width, height);
            
            // 绘制中场线和中心圈
            this.drawCenterLineAndCircle(ctx, width, height);
            
            // 绘制禁区
            this.drawPenaltyAreas(ctx, width, height);
            
            // 绘制球门
            this.drawGoals(ctx, width, height);
            
            // 绘制角旗区
            this.drawCornerFlags(ctx, width, height);
            
            // 绘制点球点
            this.drawPenaltySpots(ctx, width, height);
            
            // 绘制球门网
            this.drawGoalNets(ctx, width, height);
        },
        drawGrassBackground: function(ctx, width, height) {
            // 绘制草地纹理
            const stripeWidth = 50;
            
            // 绘制条纹
            for (let x = 0; x < width; x += stripeWidth * 2) {
                // 深绿色条纹
                ctx.fillStyle = '#006400';
                ctx.fillRect(x, 0, stripeWidth, height);
                
                // 浅绿色条纹
                ctx.fillStyle = '#008000';
                ctx.fillRect(x + stripeWidth, 0, stripeWidth, height);
            }
            
            // 添加草地纹理细节
            ctx.fillStyle = 'rgba(0, 40, 0, 0.1)';
            for (let i = 0; i < 500; i++) {
                const x = Math.random() * width;
                const y = Math.random() * height;
                const size = Math.random() * 3 + 1;
                
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();
            }
        },
        drawFieldBoundaries: function(ctx, width, height) {
            // 绘制场地边界线
            const boundaryWidth = 5;
            const margin = 50;
            
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = boundaryWidth;
            
            // 场地外框
            ctx.beginPath();
            ctx.rect(margin, margin, width - margin * 2, height - margin * 2);
            ctx.stroke();
        },
        drawCenterLineAndCircle: function(ctx, width, height) {
            const margin = 50;
            const centerX = width / 2;
            const centerY = height / 2;
            const circleRadius = 80;
            
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 3;
            
            // 中场线
            ctx.beginPath();
            ctx.moveTo(centerX, margin);
            ctx.lineTo(centerX, height - margin);
            ctx.stroke();
            
            // 中心圈
            ctx.beginPath();
            ctx.arc(centerX, centerY, circleRadius, 0, Math.PI * 2);
            ctx.stroke();
            
            // 中心点
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
            ctx.fill();
        },
        drawPenaltyAreas: function(ctx, width, height) {
            const margin = 50;
            const goalWidth = 120;
            const penaltyAreaWidth = 150;
            const penaltyAreaHeight = 400;
            const smallPenaltyAreaWidth = 50;
            const smallPenaltyAreaHeight = 150;
            
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 3;
            
            // 左侧大禁区
            ctx.beginPath();
            ctx.rect(margin, height / 2 - penaltyAreaHeight / 2, penaltyAreaWidth, penaltyAreaHeight);
            ctx.stroke();
            
            // 左侧小禁区
            ctx.beginPath();
            ctx.rect(margin, height / 2 - smallPenaltyAreaHeight / 2, smallPenaltyAreaWidth, smallPenaltyAreaHeight);
            ctx.stroke();
            
            // 右侧大禁区
            ctx.beginPath();
            ctx.rect(width - margin - penaltyAreaWidth, height / 2 - penaltyAreaHeight / 2, penaltyAreaWidth, penaltyAreaHeight);
            ctx.stroke();
            
            // 右侧小禁区
            ctx.beginPath();
            ctx.rect(width - margin - smallPenaltyAreaWidth, height / 2 - smallPenaltyAreaHeight / 2, smallPenaltyAreaWidth, smallPenaltyAreaHeight);
            ctx.stroke();
        },
        drawGoals: function(ctx, width, height) {
            const margin = 50;
            const goalWidth = 120;
            const goalHeight = 80;
            
            // 左侧球门
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(margin - 10, height / 2 - goalWidth / 2, 10, goalWidth);
            
            // 右侧球门
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(width - margin, height / 2 - goalWidth / 2, 10, goalWidth);
        },
        drawCornerFlags: function(ctx, width, height) {
            const margin = 50;
            const flagSize = 15;
            
            ctx.fillStyle = '#FFFFFF';
            
            // 四个角旗
            ctx.beginPath();
            ctx.arc(margin, margin, flagSize, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(width - margin, margin, flagSize, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(margin, height - margin, flagSize, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(width - margin, height - margin, flagSize, 0, Math.PI * 2);
            ctx.fill();
        },
        drawPenaltySpots: function(ctx, width, height) {
            const margin = 50;
            const penaltySpotDistance = 100;
            const spotSize = 8;
            
            ctx.fillStyle = '#FFFFFF';
            
            // 左侧点球点
            ctx.beginPath();
            ctx.arc(margin + penaltySpotDistance, height / 2, spotSize, 0, Math.PI * 2);
            ctx.fill();
            
            // 右侧点球点
            ctx.beginPath();
            ctx.arc(width - margin - penaltySpotDistance, height / 2, spotSize, 0, Math.PI * 2);
            ctx.fill();
        },
        drawGoalNets: function(ctx, width, height) {
            const margin = 50;
            const goalWidth = 120;
            const goalDepth = 30;
            const netSpacing = 15;
            
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.lineWidth = 1;
            
            // 左侧球门网
            for (let x = margin - goalDepth; x <= margin; x += netSpacing) {
                ctx.beginPath();
                ctx.moveTo(x, height / 2 - goalWidth / 2);
                ctx.lineTo(x, height / 2 + goalWidth / 2);
                ctx.stroke();
            }
            
            for (let y = height / 2 - goalWidth / 2; y <= height / 2 + goalWidth / 2; y += netSpacing) {
                ctx.beginPath();
                ctx.moveTo(margin - goalDepth, y);
                ctx.lineTo(margin, y);
                ctx.stroke();
            }
            
            // 右侧球门网
            for (let x = width - margin; x <= width - margin + goalDepth; x += netSpacing) {
                ctx.beginPath();
                ctx.moveTo(x, height / 2 - goalWidth / 2);
                ctx.lineTo(x, height / 2 + goalWidth / 2);
                ctx.stroke();
            }
            
            for (let y = height / 2 - goalWidth / 2; y <= height / 2 + goalWidth / 2; y += netSpacing) {
                ctx.beginPath();
                ctx.moveTo(width - margin, y);
                ctx.lineTo(width - margin + goalDepth, y);
                ctx.stroke();
            }
        }
    }
};

// 获取所有皮肤名称
mapSkins.getAllSkinNames = function() {
    return Object.keys(mapSkins).filter(key => key !== 'getAllSkinNames' && key !== 'getSkinByName');
};

// 根据名称获取皮肤配置
mapSkins.getSkinByName = function(skinName) {
    return mapSkins[skinName] || mapSkins.default;
};

// 地图配置
const mapConfig = {
    defaultWidth: 3000,  // 默认地图宽度（像素）
    defaultHeight: 2250, // 默认地图高度（像素）
    width: 3000,  // 当前地图宽度（像素）
    height: 2250, // 当前地图高度（像素）
    borderSize: 50, // 地图边界宽度
    borderColor: '#2D3748', // 地图边界颜色
    backgroundColor: '#0F172A', // 地图背景颜色
    gridSize: 50, // 网格大小
    gridColor: 'rgba(255, 255, 255, 0.05)', // 网格颜色
    currentSkin: 'default', // 当前使用的皮肤
    
    // 应用皮肤
    applySkin: function(skinName) {
        const skin = mapSkins.getSkinByName(skinName);
        if (skin) {
            this.borderColor = skin.borderColor;
            this.backgroundColor = skin.backgroundColor;
            this.gridColor = skin.gridColor;
            this.currentSkin = skinName;
            
            // 保存到本地存储
            localStorage.setItem('mapSkin', skinName);
        }
    },
    
    // 加载保存的皮肤
    loadSavedSkin: function() {
        const savedSkin = localStorage.getItem('mapSkin');
        if (savedSkin && mapSkins[savedSkin]) {
            this.applySkin(savedSkin);
        }
    }
};

// 地图相关功能函数
mapConfig.functions = {
    // 更新地图大小
    updateMapSize: function(width, height) {
        mapConfig.width = width || mapConfig.defaultWidth;
        mapConfig.height = height || mapConfig.defaultHeight;
    },
    
    // 检查点是否在地图边界内
    isPointInBounds: function(x, y, size) {
        const borderSize = mapConfig.borderSize;
        const minX = borderSize + size;
        const maxX = mapConfig.width - borderSize - size;
        const minY = borderSize + size;
        const maxY = mapConfig.height - borderSize - size;
        
        return x >= minX && x <= maxX && y >= minY && y <= maxY;
    },
    
    // 限制点在地图边界内
    clampPointToBounds: function(x, y, size) {
        const borderSize = mapConfig.borderSize;
        const minX = borderSize + size;
        const maxX = mapConfig.width - borderSize - size;
        const minY = borderSize + size;
        const maxY = mapConfig.height - borderSize - size;
        
        return {
            x: Math.max(minX, Math.min(maxX, x)),
            y: Math.max(minY, Math.min(maxY, y))
        };
    },
    
    // 计算相机边界
    getCameraBounds: function() {
        return {
            minX: 0,
            maxX: mapConfig.width - gameState.width,
            minY: 0,
            maxY: mapConfig.height - gameState.height
        };
    },
    
    // 更新相机位置
    updateCamera: function() {
        // 计算目标相机位置（玩家居中）
        const targetX = gameState.player.x - gameState.width / 2;
        const targetY = gameState.player.y - gameState.height / 2;
        
        // 限制相机边界
        const bounds = this.getCameraBounds();
        
        // 使用平滑跟随
        gameState.camera.x += (Math.max(bounds.minX, Math.min(bounds.maxX, targetX)) - gameState.camera.x) * gameState.camera.followSpeed;
        gameState.camera.y += (Math.max(bounds.minY, Math.min(bounds.maxY, targetY)) - gameState.camera.y) * gameState.camera.followSpeed;
        
        // 相机抖动效果
        if (gameState.camera.shake > 0) {
            const shakeX = (Math.random() - 0.5) * gameState.camera.shake;
            const shakeY = (Math.random() - 0.5) * gameState.camera.shake;
            gameState.camera.x += shakeX;
            gameState.camera.y += shakeY;
            gameState.camera.shake *= 0.9; // 抖动逐渐减弱
            
            if (gameState.camera.shake < 0.5) {
                gameState.camera.shake = 0;
            }
        }
    },
    
    // 绘制地图
    drawMap: function() {
        const ctx = gameState.ctx;
        const currentSkin = mapSkins.getSkinByName(mapConfig.currentSkin);
        
        // 如果当前皮肤有自定义的drawMap方法，使用它
        if (currentSkin && currentSkin.drawMap) {
            currentSkin.drawMap(ctx, mapConfig.width, mapConfig.height);
            
            // 绘制地图边界
            this.drawBorder();
        } else {
            // 否则使用默认的绘制方式
            // 绘制背景
            ctx.fillStyle = mapConfig.backgroundColor;
            ctx.fillRect(0, 0, mapConfig.width, mapConfig.height);
            
            // 绘制网格
            this.drawGrid();
            
            // 绘制边界
            this.drawBorder();
        }
    },
    
    // 绘制网格
    drawGrid: function() {
        const ctx = gameState.ctx;
        const gridSize = mapConfig.gridSize;
        const mapWidth = mapConfig.width;
        const mapHeight = mapConfig.height;
        
        ctx.strokeStyle = mapConfig.gridColor;
        ctx.lineWidth = 1;
        
        // 绘制垂直线
        for (let x = 0; x <= mapWidth; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, mapHeight);
            ctx.stroke();
        }
        
        // 绘制水平线
        for (let y = 0; y <= mapHeight; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(mapWidth, y);
            ctx.stroke();
        }
    },
    
    // 绘制地图边界
    drawBorder: function() {
        const ctx = gameState.ctx;
        const borderSize = mapConfig.borderSize;
        const mapWidth = mapConfig.width;
        const mapHeight = mapConfig.height;
        
        // 绘制边界
        ctx.fillStyle = mapConfig.borderColor;
        ctx.fillRect(0, 0, mapWidth, borderSize); // 上边界
        ctx.fillRect(0, mapHeight - borderSize, mapWidth, borderSize); // 下边界
        ctx.fillRect(0, borderSize, borderSize, mapHeight - borderSize * 2); // 左边界
        ctx.fillRect(mapWidth - borderSize, borderSize, borderSize, mapHeight - borderSize * 2); // 右边界
        
        // 添加发光效果
        const gradientVertical = ctx.createLinearGradient(borderSize, 0, borderSize + 10, 0);
        gradientVertical.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
        gradientVertical.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        const gradientHorizontal = ctx.createLinearGradient(0, borderSize, 0, borderSize + 10);
        gradientHorizontal.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
        gradientHorizontal.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradientHorizontal;
        ctx.fillRect(borderSize, borderSize, mapWidth - borderSize * 2, 10); // 上边界发光
        ctx.fillRect(borderSize, mapHeight - borderSize - 10, mapWidth - borderSize * 2, 10); // 下边界发光
        
        ctx.fillStyle = gradientVertical;
        ctx.fillRect(borderSize, borderSize, 10, mapHeight - borderSize * 2); // 左边框发光
        ctx.fillRect(mapWidth - borderSize - 10, borderSize, 10, mapHeight - borderSize * 2); // 右边框发光
    },
    
    // 绘制迷你地图
    drawMiniMap: function(x, y, width, height) {
        const ctx = gameState.ctx;
        const mapWidth = mapConfig.width;
        const mapHeight = mapConfig.height;
        const borderSize = mapConfig.borderSize;
        
        // 计算缩放比例
        const scaleX = width / mapWidth;
        const scaleY = height / mapHeight;
        
        // 绘制迷你地图背景
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.fillRect(x, y, width, height);
        
        // 绘制迷你地图边界
        ctx.strokeStyle = '#2D3748';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);
        
        // 绘制迷你地图内容
        const viewportX = x + borderSize * scaleX;
        const viewportY = y + borderSize * scaleY;
        const viewportWidth = width - borderSize * scaleX * 2;
        const viewportHeight = height - borderSize * scaleY * 2;
        
        // 绘制玩家位置（红点）
        const playerMiniX = x + borderSize * scaleX + gameState.player.x * scaleX;
        const playerMiniY = y + borderSize * scaleY + gameState.player.y * scaleY;
        const playerMiniSize = Math.max(2, gameState.player.size * scaleX);
        
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(playerMiniX, playerMiniY, playerMiniSize, 0, Math.PI * 2);
        ctx.fill();
        
        // 绘制NPC位置（小点）
        for (const npc of gameState.npcs) {
            const npcMiniX = x + borderSize * scaleX + npc.x * scaleX;
            const npcMiniY = y + borderSize * scaleY + npc.y * scaleY;
            const npcMiniSize = Math.max(1, npc.size * scaleX * 0.7);
            
            ctx.fillStyle = npc.color;
            ctx.beginPath();
            ctx.arc(npcMiniX, npcMiniY, npcMiniSize, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 绘制当前视口（半透明矩形）
        const currentViewportX = x + borderSize * scaleX + gameState.camera.x * scaleX;
        const currentViewportY = y + borderSize * scaleY + gameState.camera.y * scaleY;
        const currentViewportWidth = gameState.width * scaleX;
        const currentViewportHeight = gameState.height * scaleY;
        
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.strokeRect(currentViewportX, currentViewportY, currentViewportWidth, currentViewportHeight);
    }
};
