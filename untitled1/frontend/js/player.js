/**
 * 玩家类
 * 对应 Java: player.java
 */

class Player {
    constructor(name) {
        this.name = name;
        this.hp = 100;
        this.maxHp = 100;
        this.atk = 10;
        this.def = 0;
        this.winCount = 0;

        // 技能列表
        this.skills = [
            { name: '普通攻击', cost: 0, desc: '造成基础伤害', multiplier: 1.0, type: 'damage' },
            { name: '强力一击', cost: 10, desc: '造成180%攻击力的伤害', multiplier: 1.8, type: 'damage' },
            { name: '生命汲取', cost: 10, desc: '恢复0-20点生命值', multiplier: 1.0, type: 'drain' },
        ];

        // 背包（道具系统 - 扩展功能）
        this.backpack = [];
    }

    /**
     * 分配属性点
     * @param {number} hpPoints - 分配到生命值的点数
     * @param {number} atkPoints - 分配到攻击力的点数
     * @param {number} defPoints - 分配到防御力的点数
     * @returns {boolean} 是否分配成功（总点数是否为20）
     */
    allocatePoints(hpPoints, atkPoints, defPoints) {
        if (hpPoints + atkPoints + defPoints !== 20) {
            return false;
        }
        this.maxHp = 100 + hpPoints * 10;
        this.hp = this.maxHp;
        this.atk = 10 + atkPoints * 2;
        this.def = 0 + defPoints * 1;
        return true;
    }

    /**
     * 使用技能
     * @param {number} skillIndex - 技能索引 (0-2)
     * @returns {Object} 技能效果 { damage, drain, message }
     */
    useSkill(skillIndex) {
        const skill = this.skills[skillIndex];
        let damage = this.atk;
        let drain = 0;
        let message = '';

        switch (skillIndex) {
            case 0: // 普通攻击
                message = `使用了普通攻击`;
                damage = this.atk;
                break;

            case 1: // 强力一击
                this.hp -= 10;
                damage = this.atk * 1.8;
                message = `消耗10HP，使用了强力一击`;
                break;

            case 2: // 生命汲取
                this.hp -= 10;
                drain = Math.floor(Math.random() * 21); // 0-20
                this.hp = Math.min(this.maxHp, this.hp + drain);
                damage = this.atk;
                message = `消耗10HP，使用了生命汲取，恢复了 ${drain} 点生命值`;
                break;
        }

        return {
            skillName: skill.name,
            damage: Math.floor(damage),
            drain,
            message,
        };
    }

    /**
     * 受到伤害
     * @param {number} rawDamage - 原始伤害
     * @returns {number} 实际受到的伤害
     */
    takeDamage(rawDamage) {
        const actualDamage = Math.max(1, rawDamage - this.def);
        this.hp = Math.max(0, this.hp - actualDamage);
        return actualDamage;
    }

    /**
     * 恢复生命值
     */
    heal(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
    }

    /**
     * 战斗胜利后的处理
     * @returns {Object} { healAmount, boosted }
     */
    onVictory() {
        this.winCount++;

        // 恢复 20-40 HP
        const healAmount = Math.floor(Math.random() * 21) + 20;
        this.heal(healAmount);

        // 每3胜提升属性
        let boosted = false;
        if (this.winCount > 0 && this.winCount % 3 === 0) {
            this.boostStats();
            boosted = true;
        }

        return { healAmount, boosted };
    }

    /**
     * 属性成长
     */
    boostStats() {
        this.maxHp += 30;
        this.hp = this.maxHp;
        this.atk += 5;
        this.def += 3;
    }

    /**
     * 是否存活
     */
    isAlive() {
        return this.hp > 0;
    }

    /**
     * HP 百分比
     */
    hpPercent() {
        return Math.max(0, Math.min(100, (this.hp / this.maxHp) * 100));
    }

    /**
     * 获取属性摘要
     */
    getStats() {
        return {
            name: this.name,
            hp: this.hp,
            maxHp: this.maxHp,
            atk: this.atk,
            def: this.def,
            winCount: this.winCount,
        };
    }
}
