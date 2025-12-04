/**
 * 皮肤管理器
 * 负责处理地图皮肤的选择、应用和保存
 */

const skinManager = {
    // 初始化皮肤管理器
    init: function() {
        // 加载保存的皮肤
        this.loadSavedSkin();
        
        // 设置皮肤切换事件
        this.setupSkinEvents();
    },
    
    // 加载保存的皮肤
    loadSavedSkin: function() {
        const savedSkin = localStorage.getItem('mapSkin');
        if (savedSkin && mapSkins[savedSkin]) {
            mapConfig.applySkin(savedSkin);
            console.log(`已加载保存的皮肤: ${mapSkins.getSkinByName(savedSkin).name}`);
        } else {
            // 如果没有保存的皮肤，使用默认皮肤
            mapConfig.applySkin('default');
            console.log('使用默认皮肤');
        }
    },
    
    // 设置皮肤切换事件
    setupSkinEvents: function() {
        // 如果在地图皮肤页面，设置皮肤选择事件
        if (window.location.pathname.includes('map_skins.html')) {
            // 设置返回按钮点击事件
            document.getElementById('backButton').addEventListener('click', () => {
                window.location.href = 'index.html';
            });
            
            // 设置确认按钮点击事件
            document.getElementById('confirmButton').addEventListener('click', () => {
                const selectedSkin = document.querySelector('.skin-preview.selected');
                if (selectedSkin) {
                    const skinName = selectedSkin.dataset.skin;
                    this.applySkin(skinName);
                    alert(`已选择皮肤: ${mapSkins.getSkinByName(skinName).name}`);
                    window.location.href = 'index.html';
                } else {
                    alert('请先选择一个皮肤');
                }
            });
        }
    },
    
    // 初始化皮肤选择器
    initSkinSelector: function() {
        const skinsContainer = document.getElementById('skinsContainer');
        const previewContainer = document.getElementById('previewContainer');
        
        // 获取所有皮肤名称
        const skinNames = mapSkins.getAllSkinNames();
        
        // 清空容器
        skinsContainer.innerHTML = '';
        
        // 创建皮肤预览
        skinNames.forEach(skinName => {
            const skin = mapSkins.getSkinByName(skinName);
            
            // 创建皮肤预览卡片
            const skinPreview = document.createElement('div');
            skinPreview.className = `skin-preview bg-gray-800 rounded-xl overflow-hidden shadow-md ${mapConfig.currentSkin === skinName ? 'selected' : ''}`;
            skinPreview.dataset.skin = skinName;
            
            // 创建皮肤预览内容
            skinPreview.innerHTML = `
                <div class="p-4">
                    <h3 class="text-xl font-bold text-white mb-2">${skin.name}</h3>
                    <div class="relative w-full h-40 rounded-lg overflow-hidden">
                        <div class="absolute inset-0 border-4" style="border-color: ${skin.borderColor}"></div>
                        <div class="absolute inset-4" style="background-color: ${skin.backgroundColor}"></div>
                        <div class="absolute inset-4 grid-pattern" style="background-color: transparent;"></div>
                    </div>
                </div>
            `;
            
            // 添加点击事件
            skinPreview.addEventListener('click', () => {
                // 移除所有选中状态
                document.querySelectorAll('.skin-preview').forEach(preview => {
                    preview.classList.remove('selected');
                });
                
                // 设置当前选中状态
                skinPreview.classList.add('selected');
                
                // 更新预览区域
                this.updatePreview(skinName);
            });
            
            skinsContainer.appendChild(skinPreview);
            
            // 如果是当前皮肤，触发点击事件以确保预览区域更新
            if (mapConfig.currentSkin === skinName) {
                setTimeout(() => {
                    skinPreview.click();
                }, 100);
            }
        });
    },
    
    // 更新预览区域
    updatePreview: function(skinName) {
        const previewContainer = document.getElementById('previewContainer');
        const skin = mapSkins.getSkinByName(skinName);
        
        // 清空预览区域
        previewContainer.innerHTML = '';
        
        // 创建预览内容
        const previewContent = document.createElement('div');
        previewContent.className = 'relative w-full h-full';
        
        // 添加边界
        const border = document.createElement('div');
        border.className = 'absolute inset-0';
        border.style.borderColor = skin.borderColor;
        border.style.borderWidth = '20px';
        border.style.borderStyle = 'solid';
        
        // 添加背景
        const background = document.createElement('div');
        background.className = 'absolute inset-20';
        background.style.backgroundColor = skin.backgroundColor;
        
        // 添加网格
        const grid = document.createElement('div');
        grid.className = 'absolute inset-20 grid-pattern';
        grid.style.backgroundImage = `linear-gradient(to right, ${skin.gridColor} 1px, transparent 1px),
                                    linear-gradient(to bottom, ${skin.gridColor} 1px, transparent 1px)`;
        grid.style.backgroundSize = '50px 50px';
        
        // 添加皮肤名称
        const nameLabel = document.createElement('div');
        nameLabel.className = 'absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full';
        nameLabel.textContent = skin.name;
        
        // 组装预览内容
        previewContent.appendChild(border);
        previewContent.appendChild(background);
        previewContent.appendChild(grid);
        previewContent.appendChild(nameLabel);
        
        previewContainer.appendChild(previewContent);
    },
    
    // 应用皮肤
    applySkin: function(skinName) {
        if (mapSkins[skinName]) {
            mapConfig.applySkin(skinName);
            console.log(`已应用皮肤: ${mapSkins.getSkinByName(skinName).name}`);
            
            // 如果游戏已经开始，立即更新地图
            if (typeof gameState !== 'undefined' && gameState && gameState.startTime > 0) {
                this.updateGameMap();
            }
            
            return true;
        }
        
        console.error(`无效的皮肤名称: ${skinName}`);
        return false;
    },
    
    // 更新游戏地图
    updateGameMap: function() {
        if (gameState && gameState.ctx) {
            // 清空画布
            gameState.ctx.clearRect(0, 0, gameState.width, gameState.height);
            
            // 重新绘制地图
            mapConfig.functions.drawMap();
            
            console.log('地图已更新为当前皮肤');
        }
    }
};
