/**
 * 战斗系统
 * 对应 Java: main.java 中的战斗循环
 */

class Battle {
    /**
     * @param {Player} player
     * @param {Enemy} enemy
     * @param {Object} callbacks - UI 回调函数
     */
    constructor(player, enemy, callbacks = {}) {
        this.player = player;
        this.enemy = enemy;
        this.round = 1;
        this.battleLog = [];
        this.callbacks = callbacks;
        this.state = 'active'; // active | playerWin | playerLose
    }

    /**
     * 执行玩家回合
     * @param {number} skillIndex - 技能索引 0-2
     * @returns {Object} 回合结果
     */
    playerTurn(skillIndex) {
        if (this.state !== 'active') return null;

        // 玩家使用技能（不限制 HP - 符合原版游戏逻辑，HP 不足会在后续结算）
        const skill = this.player.skills[skillIndex];
        const skillResult = this.player.useSkill(skillIndex);
        const rawDamage = skillResult.damage;

        // 检查防御姿态（在 takeDamage 之前检查，因为 takeDamage 会清除 defending）
        const wasDefending = this.enemy.defending;
        const actualDamage = this.enemy.takeDamage(rawDamage);
        const defMsg = wasDefending
            ? '🛡️ 重装坦克的防御姿态使伤害减半！'
            : '';
        if (this.enemy.defending && this.enemy.typeKey !== 'heavyTank') {
            // 防御姿态已被消耗
        }

        const roundResult = {
            round: this.round,
            actor: 'player',
            skillName: skillResult.skillName,
            rawDamage,
            actualDamage,
            drain: skillResult.drain,
            message: skillResult.message,
            defMsg,
            enemyHp: this.enemy.hp,
            enemyMaxHp: this.enemy.maxHp,
            playerHp: this.player.hp,
            playerMaxHp: this.player.maxHp,
        };

        this.battleLog.push(roundResult);

        // 判断敌人是否被击败
        if (!this.enemy.isAlive()) {
            roundResult.enemyDefeated = true;
            this.state = 'playerWin';
        }

        if (this.callbacks.onPlayerAction) {
            this.callbacks.onPlayerAction(roundResult);
        }

        return roundResult;
    }

    /**
     * 执行敌人回合
     * @returns {Object} 回合结果
     */
    enemyTurn() {
        if (this.state !== 'active') return null;

        const attackResult = this.enemy.attack();
        const roundResult = {
            round: this.round,
            actor: 'enemy',
            message: attackResult.message,
            enemyHp: this.enemy.hp,
            enemyMaxHp: this.enemy.maxHp,
        };

        // 第一次伤害
        if (attackResult.damage > 0) {
            const actualDamage = this.player.takeDamage(attackResult.damage);
            roundResult.damage = actualDamage;
            roundResult.playerDamage = actualDamage;
        }

        // 双段攻击（敏捷刺客）
        if (attackResult.doubleHitDamage > 0 && this.player.isAlive()) {
            const secondDamage = this.player.takeDamage(attackResult.doubleHitDamage);
            roundResult.doubleHitDamage = secondDamage;
            roundResult.playerDamage = (roundResult.playerDamage || 0) + secondDamage;
            roundResult.message += ` 第二段造成 ${secondDamage} 点伤害！`;
        }

        roundResult.playerHp = this.player.hp;
        roundResult.playerMaxHp = this.player.maxHp;

        // 判断玩家是否被击败
        if (!this.player.isAlive()) {
            roundResult.playerDefeated = true;
            this.state = 'playerLose';

            // 嘲讽话术
            roundResult.taunt = this.getRandomTaunt();
        }

        this.battleLog.push(roundResult);
        this.round++;

        if (this.callbacks.onEnemyAction) {
            this.callbacks.onEnemyAction(roundResult);
        }

        return roundResult;
    }

    /**
     * 战斗胜利结算
     */
    victorySettlement() {
        const victoryResult = this.player.onVictory();
        return {
            healAmount: victoryResult.healAmount,
            boosted: victoryResult.boosted,
            winCount: this.player.winCount,
            playerHp: this.player.hp,
            playerMaxHp: this.player.maxHp,
            totalRounds: this.round,
        };
    }

    /**
     * 获取随机嘲讽话术
     */
    getRandomTaunt() {
        const taunts = [
            '就这？我还没用力你就倒下了！',
            '回去再练练吧，菜鸟！',
            '你的战斗力连村口的鸡都不如！',
            '这也配叫格斗家？笑死我了！',
            '我闭着眼睛都能打赢你！',
            '弱爆了！下一个！',
            '你的招式软绵绵的，没吃饭吗？',
            '看来你的修炼还远远不够啊！',
        ];
        return taunts[Math.floor(Math.random() * taunts.length)];
    }

    /**
     * 获取战斗状态
     */
    getState() {
        return this.state;
    }
}
