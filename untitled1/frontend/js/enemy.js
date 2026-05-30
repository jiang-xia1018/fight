/**
 * 敌人类
 * 对应 Java: enemy.java
 */

const ENEMY_TYPES = {
    juniorWarrior: {
        name: '初级战士',
        hp: 80,
        atk: 15,
        def: 10,
        skillName: '猛击',
        skillMultiplier: 1.5,
        spriteKey: 'juniorWarrior',
        skillDesc: '造成150%伤害',
    },
    agileAssassin: {
        name: '敏捷刺客',
        hp: 60,
        atk: 20,
        def: 5,
        skillName: '快速攻击',
        skillMultiplier: 0.5,
        spriteKey: 'agileAssassin',
        skillDesc: '2次50%伤害攻击',
        doubleHit: true,
    },
    heavyTank: {
        name: '重装坦克',
        hp: 120,
        atk: 10,
        def: 20,
        skillName: '防御姿态',
        skillMultiplier: 0,
        spriteKey: 'heavyTank',
        skillDesc: '下回合受伤减半',
        isDefend: true,
    },
    mysticMage: {
        name: '神秘法师',
        hp: 70,
        atk: 25,
        def: 8,
        skillName: '火球术',
        skillMultiplier: 1.8,
        spriteKey: 'mysticMage',
        skillDesc: '造成180%伤害',
    },
};

class Enemy {
    /**
     * @param {string} typeKey - ENEMY_TYPES 中的键
     */
    constructor(typeKey) {
        const template = ENEMY_TYPES[typeKey];
        if (!template) throw new Error(`未知敌人类型: ${typeKey}`);

        this.typeKey = typeKey;
        this.name = template.name;
        this.hp = template.hp;
        this.maxHp = template.hp;
        this.atk = template.atk;
        this.def = template.def;
        this.skillName = template.skillName;
        this.skillMultiplier = template.skillMultiplier;
        this.spriteKey = template.spriteKey;
        this.skillDesc = template.skillDesc;
        this.doubleHit = template.doubleHit || false;
        this.isDefend = template.isDefend || false;
        this.defending = false;
    }

    /**
     * 敌人成长
     * @param {number} streak - 玩家连胜场次
     */
    scaleStats(streak) {
        this.hp += streak * 10;
        this.maxHp = this.hp;
        this.atk += streak * 3;
        this.def += streak * 2;
    }

    /**
     * 敌人攻击（AI 选择）
     * @returns {Object} { damage, message, doubleHitDamage }
     */
    attack() {
        const roll = Math.random() * 100;
        let damage = 0;
        let message = '';
        let doubleHitDamage = 0;
        let usedDefend = false;

        if (roll > 50) {
            // 使用技能
            switch (this.typeKey) {
                case 'juniorWarrior':
                    damage = Math.floor(this.atk * 1.5);
                    message = `【${this.name}】使用了猛击，造成150%伤害！`;
                    break;

                case 'agileAssassin':
                    damage = Math.floor(this.atk * 0.5);
                    doubleHitDamage = Math.floor(this.atk * 0.5);
                    message = `【${this.name}】使用了快速攻击，连续2段伤害！`;
                    break;

                case 'heavyTank':
                    this.defending = true;
                    usedDefend = true;
                    damage = 0;
                    message = `【${this.name}】开启了防御姿态，下回合受伤减半！`;
                    break;

                case 'mysticMage':
                    damage = Math.floor(this.atk * 1.8);
                    message = `【${this.name}】释放了火球术，造成180%伤害！`;
                    break;
            }
        } else {
            // 普通攻击
            damage = this.atk;
            message = `【${this.name}】使用了普通攻击`;
        }

        return { damage, message, doubleHitDamage, usedDefend };
    }

    /**
     * 受到伤害（考虑防御姿态）
     * @param {number} rawDamage - 原始伤害
     * @returns {number} 实际伤害
     */
    takeDamage(rawDamage) {
        let actualDamage = Math.max(1, rawDamage - this.def);

        if (this.defending) {
            actualDamage = Math.floor(actualDamage / 2);
            this.defending = false; // 只持续一回合
        }

        this.hp = Math.max(0, this.hp - actualDamage);
        return actualDamage;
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
            skillName: this.skillName,
            defending: this.defending,
        };
    }
}
