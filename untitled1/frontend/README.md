# ⚔️ 文字格斗游戏 - Web 前端

## 启动方式

直接在浏览器打开 `index.html` 即可，无需服务器。

## 如何修改角色外观

### 方式1：修改 CSS 像素画（最简单）

编辑 `js/sprites.js`，找到对应角色的 `pixelData`（16x16 像素网格）和 `palette`（调色板）进行修改。

每个字符对应一种颜色：
- `t` = 透明 | `s` = 肤色 | `a` = 盔甲色
- `d` = 深色 | `c` = 点缀色 | `w` = 武器色 | `h` = 头发色

修改 `palette` 中的颜色值即可改变角色配色。

### 方式2：替换为 PNG 精灵图（推荐用于专业外观）

1. 将 PNG 精灵图放入 `assets/sprites/` 目录
2. 在 `sprites.js` 中修改对应角色配置：
```js
player: {
    type: 'image',      // 改为 'image'
    src: 'assets/sprites/warrior.png',
    frameWidth: 64,     // 单帧宽度
    frameHeight: 64,    // 单帧高度
}
```

### 免费精灵图资源
- [CraftPix Free Warrior](https://craftpix.net/freebies/free-warrior-4-direction-character-sprites/)
- [LPC Character Generator](https://gaurav.munjal.us/Universal-LPC-Spritesheet-Character-Generator)
- [OpenGameArt CC0 Characters](https://opengameart.org/content/free-cc0-modular-animated-vector-characters-2d)

## 项目结构

```
frontend/
  index.html          # 主页面
  css/
    style.css         # 全局样式
    battle.css        # 战斗界面样式与动画
  js/
    game.js           # 游戏主控制器（状态机 + UI）
    player.js         # 玩家类
    enemy.js          # 敌人类
    battle.js         # 战斗系统
    auth.js           # 登录注册（LocalStorage）
    sprites.js        # 角色精灵配置
  assets/sprites/     # 精灵图 PNG（可选）
```

## 游戏规则

与原 Java 控制台版本完全一致：
- 20点属性分配（HP/ATK/DEF）
- 回合制战斗（3种技能）
- 4种敌人（初级战士/敏捷刺客/重装坦克/神秘法师）
- 每3胜属性成长
- 敌人随连胜变强
