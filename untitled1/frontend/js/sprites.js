/**
 * 角色精灵配置系统
 *
 * 两种模式：
 * 1. CSS像素画模式（默认）- 使用Canvas渲染像素网格
 * 2. PNG精灵图模式 - 将PNG放入 assets/sprites/ 目录后修改配置
 *
 * 修改角色外观：
 * - 像素画：修改对应角色的 pixelData 数组和 palette 颜色
 * - PNG：设置 type: 'image' 并指定 src 路径
 */

const SPRITES = {
    // ============ 玩家（战士）============
    player: {
        name: '勇士',
        type: 'pixel',
        size: 16,
        palette: {
            transparent: 'transparent',
            skin: '#FFD5B8',      // 肤色
            armor: '#4A90D9',      // 盔甲蓝
            dark: '#2C5F8A',       // 深蓝
            accent: '#FFD700',     // 金色装饰
            weapon: '#C0C0C0',     // 银色武器
            hair: '#3D2B1F',       // 深棕头发
        },
        // 16x16 像素数据，每个字符对应 palette 中的一个颜色
        // t=transparent, s=skin, a=armor, d=dark, c=accent, w=weapon, h=hair
        pixelData: [
            '....hhhhhh......',
            '...hshshshh.....',
            '...hshshshh.....',
            '...aaaaaaaaa....',
            '..aaaaaaaaaaa...',
            '..aadaadaadaa...',
            '..aaaaaaaaaaa...',
            '..aasssssssaa...',
            '..aasssssssaa...',
            '..aaccccccacd...',
            '..aaccccccacd...',
            '...aaaacaaaa....',
            '....aaaaaaa.....',
            '....aa.a.aa.....',
            '....aa.a.aa.....',
            '....www.www.....',
        ],
        scale: 4, // 放大倍数
    },

    // ============ 初级战士 ============
    juniorWarrior: {
        name: '初级战士',
        type: 'pixel',
        size: 16,
        palette: {
            transparent: 'transparent',
            skin: '#E8B88A',
            armor: '#CC4444',
            dark: '#8B2222',
            accent: '#FF6600',
            weapon: '#AAAAAA',
            hair: '#553322',
        },
        pixelData: [
            '....hhhhhh......',
            '...hhhhhhhh.....',
            '...hshshshh.....',
            '...aaaaaaaaa....',
            '..aaaaaaaaaaa...',
            '..aadaadaadaa...',
            '..aaaaaaaaaaa...',
            '..aasssssssaa...',
            '..aasssssssaa...',
            '..adddddddaaa...',
            '..adddddddadd...',
            '...aaa.aaaaa....',
            '....aa..aaa.....',
            '....ww..www.....',
            '....ww..www.....',
            '....ww..www.....',
        ],
        scale: 4,
    },

    // ============ 敏捷刺客 ============
    agileAssassin: {
        name: '敏捷刺客',
        type: 'pixel',
        size: 16,
        palette: {
            transparent: 'transparent',
            skin: '#D4A574',
            armor: '#3D1C54',
            dark: '#1A0A28',
            accent: '#8B008B',
            weapon: '#E0E0E0',
            hair: '#1A1A2E',
        },
        pixelData: [
            '....hhhhhh......',
            '...hhhhhhhh.....',
            '...hshshshh.....',
            '...aaaaaaaaa....',
            '..aaaaaaaaaaa...',
            '..aaaaaacaaaaa..',
            '..adddddddddaa..',
            '..aasssssssaa...',
            '..addsssssdda...',
            '..addddddddda...',
            '..aadddaaddda...',
            '...ww..aww.a....',
            '...ww..a.ww.....',
            '...ww..a.ww.....',
            '...ww..a.ww.....',
            '...ww..a.ww.....',
        ],
        scale: 4,
    },

    // ============ 重装坦克 ============
    heavyTank: {
        name: '重装坦克',
        type: 'pixel',
        size: 16,
        palette: {
            transparent: 'transparent',
            skin: '#C4956A',
            armor: '#7B8B6F',
            dark: '#4A5342',
            accent: '#B8860B',
            weapon: '#8B8B83',
            hair: '#444444',
        },
        pixelData: [
            '....dddddd......',
            '...dddddddd.....',
            '...dadaadadd....',
            '...aaaaaaaaa....',
            '..aaaaaaaaaaa...',
            '..aaddaddaddaa..',
            '..aaaaaaaaaaa...',
            '..aasssssssaa...',
            '..aasssssssaa...',
            '..aacccccccaad..',
            '..aacccccccaad..',
            '...daaaaaaad....',
            '...ddddddddd....',
            '...dd.dd.ddd....',
            '...dd.dd.ddd....',
            '...dd.dd.ddd....',
        ],
        scale: 4,
    },

    // ============ 神秘法师 ============
    mysticMage: {
        name: '神秘法师',
        type: 'pixel',
        size: 16,
        palette: {
            transparent: 'transparent',
            skin: '#F0D5B0',
            armor: '#6B3FA0',
            dark: '#3D1F6A',
            accent: '#00CCFF',
            weapon: '#8B6914',
            hair: '#E8E8E8',
        },
        pixelData: [
            '....hhhhhh......',
            '...hhhhhhhh.....',
            '...hshshshh.....',
            '...aaaaaaaaa....',
            '..aaaaaaaaaaa...',
            '..aadaadaadaa...',
            '..aaaaaaaaaaa...',
            '..aasssssssaa...',
            '..aasssssssaa...',
            '..aaccccccdaa...',
            '..aaccccccdaa...',
            '...aaa.aaaa.....',
            '...www.wwww.....',
            '...www..www.....',
            '...www..www.....',
            '...www..www.....',
        ],
        scale: 4,
    },
};

/**
 * 将像素数据渲染到 Canvas
 * @param {CanvasRenderingContext2D} ctx
 * @param {Object} spriteConfig - SPRITES 中的配置对象
 * @param {number} targetWidth - 目标宽度（像素）
 * @param {number} targetHeight - 目标高度（像素）
 */
function renderSpriteToCanvas(ctx, spriteConfig, targetWidth, targetHeight) {
    const { size, palette, pixelData, scale } = spriteConfig;
    const pixelSize = Math.min(targetWidth / size, targetHeight / size);

    // 颜色映射：将单字符映射到 palette 键
    const colorMap = {
        't': 'transparent',
        's': 'skin',
        'a': 'armor',
        'd': 'dark',
        'c': 'accent',
        'w': 'weapon',
        'h': 'hair',
    };

    ctx.clearRect(0, 0, targetWidth, targetHeight);

    for (let y = 0; y < size; y++) {
        const row = pixelData[y] || '';
        for (let x = 0; x < Math.min(row.length, size); x++) {
            const char = row[x];
            const colorKey = colorMap[char];
            if (colorKey && colorKey !== 'transparent') {
                const color = palette[colorKey];
                if (color && color !== 'transparent') {
                    ctx.fillStyle = color;
                    ctx.fillRect(
                        x * pixelSize,
                        y * pixelSize,
                        Math.ceil(pixelSize),
                        Math.ceil(pixelSize)
                    );
                }
            }
        }
    }
}

/**
 * 创建角色的 Canvas 元素
 * @param {string} spriteKey - SPRITES 中的键名
 * @param {number} displaySize - 显示大小（像素）
 * @returns {HTMLCanvasElement}
 */
function createCharacterCanvas(spriteKey, displaySize = 128) {
    const config = SPRITES[spriteKey];
    if (!config) return null;

    const canvas = document.createElement('canvas');
    canvas.width = displaySize;
    canvas.height = displaySize;
    canvas.className = 'character-sprite';
    canvas.dataset.spriteKey = spriteKey;

    const ctx = canvas.getContext('2d');
    renderSpriteToCanvas(ctx, config, displaySize, displaySize);

    return canvas;
}

/**
 * 获取角色名称
 */
function getSpriteName(spriteKey) {
    return SPRITES[spriteKey]?.name || spriteKey;
}

/**
 * 获取敌人精灵键名列表
 */
function getEnemySpriteKeys() {
    return ['juniorWarrior', 'agileAssassin', 'heavyTank', 'mysticMage'];
}
