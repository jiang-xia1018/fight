/**
 * 游戏主控制器
 * 管理所有 UI 屏幕和游戏状态
 */

class Game {
    constructor() {
        this.auth = new Auth();
        this.player = null;
        this.battle = null;
        this.totalBattles = 0;
        this.state = 'login'; // login | createChar | battle | victory | defeat | gameOver
    }

    // ============ 初始化 ============

    init() {
        this.showScreen('login-screen');
        this.setupLoginEvents();
        this.renderAllCharacterPreviews();
    }

    // ============ 屏幕管理 ============

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.remove('hidden');
            // 动画
            screen.style.opacity = '0';
            screen.style.transform = 'translateY(10px)';
            requestAnimationFrame(() => {
                screen.style.transition = 'opacity 0.3s, transform 0.3s';
                screen.style.opacity = '1';
                screen.style.transform = 'translateY(0)';
            });
        }
    }

    // ============ 登录界面 ============

    setupLoginEvents() {
        // 标签页切换
        document.getElementById('tab-login').addEventListener('click', () => this.switchAuthTab('login'));
        document.getElementById('tab-register').addEventListener('click', () => this.switchAuthTab('register'));

        // 登录表单
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // 注册表单
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // 刷新验证码
        const refreshLoginCaptcha = () => {
            document.getElementById('captcha-display-login').textContent = this.auth.generateCaptcha();
        };
        const refreshRegCaptcha = () => {
            document.getElementById('captcha-display-register').textContent = this.auth.generateCaptcha();
        };
        document.getElementById('refresh-captcha-login').addEventListener('click', refreshLoginCaptcha);
        document.getElementById('refresh-captcha-register').addEventListener('click', refreshRegCaptcha);
        document.getElementById('captcha-display-login').addEventListener('click', refreshLoginCaptcha);
        document.getElementById('captcha-display-register').addEventListener('click', refreshRegCaptcha);

        // 初始化验证码
        document.getElementById('captcha-display-login').textContent = this.auth.generateCaptcha();
        document.getElementById('captcha-display-register').textContent = this.auth.generateCaptcha();

        // 用户名实时验证
        document.getElementById('reg-username').addEventListener('input', (e) => {
            const result = this.auth.validateUsername(e.target.value);
            const hint = document.getElementById('reg-username-hint');
            if (e.target.value.length > 0 && !result.valid) {
                hint.textContent = result.message;
                hint.style.color = '#ff6b6b';
            } else if (e.target.value.length > 0 && result.valid) {
                hint.textContent = '✓ 用户名格式正确';
                hint.style.color = '#51cf66';
            } else {
                hint.textContent = '';
            }
        });

        // 密码实时验证
        document.getElementById('reg-password').addEventListener('input', (e) => {
            const result = this.auth.validatePassword(e.target.value);
            const hint = document.getElementById('reg-password-hint');
            if (e.target.value.length > 0 && !result.valid) {
                hint.textContent = result.message;
                hint.style.color = '#ff6b6b';
            } else if (e.target.value.length > 0 && result.valid) {
                hint.textContent = '✓ 密码格式正确';
                hint.style.color = '#51cf66';
            } else {
                hint.textContent = '';
            }
        });
    }

    switchAuthTab(tab) {
        document.getElementById('tab-login').classList.toggle('active', tab === 'login');
        document.getElementById('tab-register').classList.toggle('active', tab === 'register');
        document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
        document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
        this.showMessage('auth-message', '', '');
    }

    handleLogin() {
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value.trim();
        const captchaInput = document.getElementById('login-captcha').value.trim();
        const captchaExpected = document.getElementById('captcha-display-login').textContent;

        if (!username || !password) {
            this.showMessage('auth-message', '请填写用户名和密码', 'error');
            return;
        }

        const result = this.auth.login(username, password, captchaInput, captchaExpected);

        if (result.success) {
            this.showMessage('auth-message', result.message, 'success');
            setTimeout(() => this.startCharacterCreation(), 800);
        } else {
            this.showMessage('auth-message', result.message, 'error');
            // 刷新验证码
            document.getElementById('captcha-display-login').textContent = this.auth.generateCaptcha();
            document.getElementById('login-captcha').value = '';

            if (result.locked || result.needRegister) {
                // 清除表单
                document.getElementById('login-username').value = '';
                document.getElementById('login-password').value = '';
            }
        }
    }

    handleRegister() {
        const username = document.getElementById('reg-username').value.trim();
        const password = document.getElementById('reg-password').value.trim();
        const passwordConfirm = document.getElementById('reg-password-confirm').value.trim();
        const captchaInput = document.getElementById('reg-captcha').value.trim();
        const captchaExpected = document.getElementById('captcha-display-register').textContent;

        // 验证用户名
        const userValid = this.auth.validateUsername(username);
        if (!userValid.valid) {
            this.showMessage('auth-message', userValid.message, 'error');
            return;
        }

        // 验证密码
        const pwdValid = this.auth.validatePassword(password);
        if (!pwdValid.valid) {
            this.showMessage('auth-message', pwdValid.message, 'error');
            return;
        }

        // 验证两次密码一致
        if (password !== passwordConfirm) {
            this.showMessage('auth-message', '两次输入的密码不一致', 'error');
            return;
        }

        // 验证码
        if (captchaInput !== captchaExpected) {
            this.showMessage('auth-message', '验证码输入错误，请重新输入', 'error');
            document.getElementById('captcha-display-register').textContent = this.auth.generateCaptcha();
            document.getElementById('reg-captcha').value = '';
            return;
        }

        const result = this.auth.register(username, password);
        if (result.success) {
            this.showMessage('auth-message', result.message, 'success');
            setTimeout(() => this.startCharacterCreation(), 800);
        } else {
            this.showMessage('auth-message', result.message, 'error');
        }
    }

    showMessage(containerId, message, type) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.textContent = message;
        container.className = `message ${type}`;
    }

    // ============ 角色创建 ============

    startCharacterCreation() {
        this.state = 'createChar';
        this.showScreen('create-char-screen');
        document.getElementById('char-username').textContent = this.auth.getCurrentUsername();

        // 重置属性分配
        this.remainingPoints = 20;
        this.allocatedHp = 0;
        this.allocatedAtk = 0;
        this.allocatedDef = 0;
        this.updateAllocationUI();

        // 设置滑块
        ['hp', 'atk', 'def'].forEach(stat => {
            const slider = document.getElementById(`slider-${stat}`);
            const input = document.getElementById(`input-${stat}`);
            slider.value = 0;
            slider.max = 20;
            input.value = 0;
        });

        this.setupAllocationEvents();
        this.updateCharacterPreview();
    }

    setupAllocationEvents() {
        // 防止重复绑定事件
        if (this._allocationEventsSetup) return;
        this._allocationEventsSetup = true;

        const syncInputs = (stat) => {
            const slider = document.getElementById(`slider-${stat}`);
            const input = document.getElementById(`input-${stat}`);
            slider.addEventListener('input', () => {
                input.value = slider.value;
                this.recalculateAllocation();
            });
            input.addEventListener('input', () => {
                let val = parseInt(input.value) || 0;
                val = Math.max(0, Math.min(20, val));
                input.value = val;
                slider.value = val;
                this.recalculateAllocation();
            });
        };

        syncInputs('hp');
        syncInputs('atk');
        syncInputs('def');

        document.getElementById('btn-confirm-char').addEventListener('click', () => {
            if (this.remainingPoints > 0) {
                this.showMessage('char-message', `还有 ${this.remainingPoints} 点属性未分配！`, 'error');
                return;
            }
            if (this.remainingPoints < 0) {
                this.showMessage('char-message', `属性点超出 ${Math.abs(this.remainingPoints)} 点，请调整！`, 'error');
                return;
            }
            this.createPlayer();
        });

        document.getElementById('btn-reset-char').addEventListener('click', () => {
            document.getElementById('slider-hp').value = 0;
            document.getElementById('input-hp').value = 0;
            document.getElementById('slider-atk').value = 0;
            document.getElementById('input-atk').value = 0;
            document.getElementById('slider-def').value = 0;
            document.getElementById('input-def').value = 0;
            this.recalculateAllocation();
        });
    }

    recalculateAllocation() {
        this.allocatedHp = parseInt(document.getElementById('input-hp').value) || 0;
        this.allocatedAtk = parseInt(document.getElementById('input-atk').value) || 0;
        this.allocatedDef = parseInt(document.getElementById('input-def').value) || 0;

        this.remainingPoints = 20 - (this.allocatedHp + this.allocatedAtk + this.allocatedDef);

        this.updateAllocationUI();
        this.updateCharacterPreview();
    }

    updateAllocationUI() {
        const remaining = document.getElementById('remaining-points');
        const remainingLabel = document.getElementById('remaining-label');
        const confirmBtn = document.getElementById('btn-confirm-char');

        if (this.remainingPoints < 0) {
            remaining.textContent = Math.abs(this.remainingPoints);
            remaining.style.color = '#ff4757';
            if (remainingLabel) remainingLabel.textContent = '超出点数：';
            remainingLabel.style.color = '#ff4757';
            confirmBtn.disabled = true;
            confirmBtn.style.opacity = '0.5';
        } else if (this.remainingPoints === 0) {
            remaining.textContent = this.remainingPoints;
            remaining.style.color = '#51cf66';
            if (remainingLabel) remainingLabel.textContent = '剩余点数：';
            remainingLabel.style.color = '#ffd43b';
            confirmBtn.disabled = false;
            confirmBtn.style.opacity = '1';
        } else {
            remaining.textContent = this.remainingPoints;
            remaining.style.color = '#ffd43b';
            if (remainingLabel) remainingLabel.textContent = '剩余点数：';
            remainingLabel.style.color = '#ffd43b';
            confirmBtn.disabled = true;
            confirmBtn.style.opacity = '0.5';
        }

        document.getElementById('preview-hp').textContent = 100 + this.allocatedHp * 10;
        document.getElementById('preview-atk').textContent = 10 + this.allocatedAtk * 2;
        document.getElementById('preview-def').textContent = 0 + this.allocatedDef * 1;
    }

    updateCharacterPreview() {
        // 更新角色创建页面的预览
        this.renderCharacterCanvas('char-preview-canvas', 'player', 120);
    }

    createPlayer() {
        this.player = new Player(this.auth.getCurrentUsername());
        this.player.allocatePoints(this.allocatedHp, this.allocatedAtk, this.allocatedDef);
        this.totalBattles = 1;

        this.showMessage('char-message', '角色创建成功！开始你的冒险吧！', 'success');
        setTimeout(() => this.startBattle(), 1000);
    }

    // ============ 战斗系统 ============

    startBattle() {
        this.state = 'battle';
        this.showScreen('battle-screen');

        // 随机选择敌人
        const enemyKeys = Object.keys(ENEMY_TYPES);
        const randomKey = enemyKeys[Math.floor(Math.random() * enemyKeys.length)];
        const enemy = new Enemy(randomKey);

        // 敌人成长
        enemy.scaleStats(this.player.winCount);

        // 创建战斗
        this.battle = new Battle(this.player, enemy, {
            onPlayerAction: (result) => this.onPlayerActionResult(result),
            onEnemyAction: (result) => this.onEnemyActionResult(result),
        });

        this.updateBattleUI();
        this.setupBattleEvents();
        this.updateBattleLog(`⚔️ 第 ${this.totalBattles} 场战斗开始！对手: ${enemy.name}`);
        this.updateBattleLog(`敌人属性 — HP:${enemy.hp} ATK:${enemy.atk} DEF:${enemy.def} 技能:${enemy.skillName}`);
        this.updateBattleLog(`⚔️ 第 1 回合开始！`);
    }

    updateBattleUI() {
        const enemy = this.battle.enemy;
        const player = this.player;

        // 战斗标题
        document.getElementById('battle-title').textContent =
            `⚔️ 第 ${this.totalBattles} 场战斗 — VS ${enemy.name}`;

        // 回合数
        document.getElementById('round-number').textContent = this.battle.round;

        // 渲染角色
        this.renderCharacterCanvas('player-canvas', 'player', 140);
        this.renderCharacterCanvas('enemy-canvas', enemy.spriteKey, 140);

        // 玩家信息
        document.getElementById('player-name').textContent = player.name;
        document.getElementById('player-stats').textContent =
            `ATK:${player.atk} DEF:${player.def} 胜场:${player.winCount}`;

        // 敌人信息
        document.getElementById('enemy-name').textContent = enemy.name;
        document.getElementById('enemy-stats').textContent =
            `ATK:${enemy.atk} DEF:${enemy.def} 技能:${enemy.skillName}`;

        // HP 条
        this.updateHpBars();

        // 技能按钮
        this.updateSkillButtons();

        // 回合提示
        document.getElementById('turn-indicator').textContent = '===== 你的回合 =====';
        document.getElementById('turn-indicator').style.color = '#ffd43b';

        // 启用技能按钮
        document.querySelectorAll('.skill-btn').forEach(btn => btn.disabled = false);
    }

    updateHpBars() {
        const player = this.player;
        const enemy = this.battle.enemy;

        // 玩家 HP
        const playerPercent = player.hpPercent();
        document.getElementById('player-hp-bar').style.width = playerPercent + '%';
        document.getElementById('player-hp-text').textContent = `${player.hp}/${player.maxHp}`;

        // HP 条颜色
        const playerBar = document.getElementById('player-hp-bar');
        playerBar.className = 'hp-fill';
        if (playerPercent <= 25) playerBar.classList.add('danger');
        else if (playerPercent <= 50) playerBar.classList.add('warning');

        // 敌人 HP
        const enemyPercent = enemy.hpPercent();
        document.getElementById('enemy-hp-bar').style.width = enemyPercent + '%';
        document.getElementById('enemy-hp-text').textContent = `${enemy.hp}/${enemy.maxHp}`;

        const enemyBar = document.getElementById('enemy-hp-bar');
        enemyBar.className = 'hp-fill';
        if (enemyPercent <= 25) enemyBar.classList.add('danger');
        else if (enemyPercent <= 50) enemyBar.classList.add('warning');
    }

    updateSkillButtons() {
        const player = this.player;
        document.getElementById('btn-skill1').querySelector('.skill-cost').textContent = '无消耗';
        document.getElementById('btn-skill2').querySelector('.skill-cost').textContent = `消耗10HP`;
        document.getElementById('btn-skill3').querySelector('.skill-cost').textContent = `消耗10HP`;

        // 没有 HP 限制 - 匹配原版游戏，玩家可以选择冒险使用技能
        document.getElementById('btn-skill2').disabled = !player.isAlive();
        document.getElementById('btn-skill3').disabled = !player.isAlive();
    }

    setupBattleEvents() {
        // 技能按钮
        document.getElementById('btn-skill1').onclick = () => this.executePlayerTurn(0);
        document.getElementById('btn-skill2').onclick = () => this.executePlayerTurn(1);
        document.getElementById('btn-skill3').onclick = () => this.executePlayerTurn(2);
    }

    executePlayerTurn(skillIndex) {
        if (this.battle.state !== 'active') return;

        // 禁用按钮，防止重复点击
        document.querySelectorAll('.skill-btn').forEach(btn => btn.disabled = true);

        const result = this.battle.playerTurn(skillIndex);

        if (result.error) {
            this.updateBattleLog(`❌ ${result.message}`);
            document.querySelectorAll('.skill-btn').forEach(btn => btn.disabled = false);
            this.updateSkillButtons();
            return;
        }

        // 动画效果
        this.animateAttack('enemy', result);
    }

    onPlayerActionResult(result) {
        this.updateBattleLog(`💥 ${result.message}，造成 ${result.actualDamage} 点伤害！`);
        if (result.defMsg) {
            this.updateBattleLog(result.defMsg);
        }

        setTimeout(() => {
            this.updateHpBars();

            if (result.enemyDefeated) {
                this.handlePlayerWin();
            } else if (!this.player.isAlive()) {
                // 玩家因技能消耗而倒下（例如强力一击消耗10HP导致HP归零）
                this.updateBattleLog(`💀 你因技能消耗过多体力而倒下...`);
                this.handlePlayerLose(this.battle.getRandomTaunt());
            } else {
                // 敌人回合
                this.updateBattleLog(`===== ${this.battle.enemy.name}的回合 =====`);
                document.getElementById('turn-indicator').textContent = `===== ${this.battle.enemy.name}的回合 =====`;
                document.getElementById('turn-indicator').style.color = '#ff6b6b';

                setTimeout(() => {
                    const enemyResult = this.battle.enemyTurn();
                    this.onEnemyActionResult(enemyResult);
                }, 800);
            }
        }, 600);
    }

    onEnemyActionResult(result) {
        this.updateBattleLog(`⚔️ ${result.message}`);
        if (result.playerDamage) {
            this.updateBattleLog(`对你造成了 ${result.playerDamage} 点伤害！`);
        }

        // 动画
        this.animateAttack('player', result);

        setTimeout(() => {
            this.updateHpBars();

            if (result.playerDefeated) {
                this.handlePlayerLose(result.taunt);
            } else {
                // 下一回合
                this.updateBattleLog(`⚔️ 第 ${this.battle.round} 回合开始！`);
                document.getElementById('turn-indicator').textContent = '===== 你的回合 =====';
                document.getElementById('turn-indicator').style.color = '#ffd43b';
                document.getElementById('round-number').textContent = this.battle.round;
                document.querySelectorAll('.skill-btn').forEach(btn => btn.disabled = false);
                this.updateSkillButtons();
            }
        }, 600);
    }

    animateAttack(target, result) {
        const canvasId = target === 'enemy' ? 'enemy-canvas' : 'player-canvas';
        const canvas = document.getElementById(canvasId);

        // 抖动动画
        canvas.style.animation = 'none';
        canvas.offsetHeight; // 触发回流
        canvas.style.animation = 'shake 0.5s ease';

        // 伤害数字
        const damage = result.actualDamage || result.playerDamage || result.damage || 0;
        if (damage > 0) {
            this.showDamageNumber(target, damage);
        }
    }

    showDamageNumber(target, damage) {
        const container = target === 'enemy'
            ? document.getElementById('enemy-area')
            : document.getElementById('player-area');

        const numEl = document.createElement('div');
        numEl.className = 'damage-number';
        numEl.textContent = `-${damage}`;
        numEl.style.left = '50%';
        numEl.style.top = '40%';
        container.appendChild(numEl);

        numEl.addEventListener('animationend', () => numEl.remove());
    }

    handlePlayerWin() {
        this.updateBattleLog(`🎉 你击败了 ${this.battle.enemy.name}！`);
        const settlement = this.battle.victorySettlement();
        this.updateBattleLog(`💚 战斗结束！你恢复了 ${settlement.healAmount} 点生命值`);

        if (settlement.boosted) {
            this.updateBattleLog(`🌟 连胜三场！属性提升 — HP+30 ATK+5 DEF+3`);
        }

        this.updateBattleLog(`🏆 当前胜场: ${settlement.winCount}`);
        this.updateHpBars();

        // 显示结算界面
        this.showVictoryScreen(settlement);
    }

    handlePlayerLose(taunt) {
        this.updateBattleLog(`💀 你被 ${this.battle.enemy.name} 击败了...`);
        if (taunt) {
            this.updateBattleLog(`😈 ${this.battle.enemy.name}: "${taunt}"`);
        }

        setTimeout(() => {
            this.showGameOverScreen();
        }, 1500);
    }

    showVictoryScreen(settlement) {
        document.getElementById('victory-enemy-name').textContent = this.battle.enemy.name;
        document.getElementById('victory-heal').textContent = settlement.healAmount;
        document.getElementById('victory-wins').textContent = settlement.winCount;
        document.getElementById('victory-stats').textContent =
            `当前属性 — HP:${this.player.hp}/${this.player.maxHp} ATK:${this.player.atk} DEF:${this.player.def}`;

        if (settlement.boosted) {
            document.getElementById('victory-boost').classList.remove('hidden');
        } else {
            document.getElementById('victory-boost').classList.add('hidden');
        }

        document.getElementById('victory-overlay').classList.remove('hidden');

        // 继续按钮
        document.getElementById('btn-continue').onclick = () => {
            document.getElementById('victory-overlay').classList.add('hidden');
            this.totalBattles++;
            this.battleLogClean();
            this.startBattle();
        };

        // 退出按钮
        document.getElementById('btn-quit').onclick = () => {
            document.getElementById('victory-overlay').classList.add('hidden');
            this.showGameOverScreen();
        };
    }

    showGameOverScreen() {
        this.showScreen('gameover-screen');
        document.getElementById('gameover-wins').textContent = this.player.winCount;
        document.getElementById('gameover-battles').textContent = this.totalBattles;
        document.getElementById('gameover-stats').textContent =
            `HP:${this.player.maxHp} ATK:${this.player.atk} DEF:${this.player.def}`;
        document.getElementById('gameover-name').textContent = this.player.name;

        document.getElementById('btn-restart').onclick = () => {
            this.resetGame();
        };
    }

    resetGame() {
        this.player = null;
        this.battle = null;
        this.totalBattles = 0;
        this.state = 'login';
        this.showScreen('login-screen');
        document.getElementById('captcha-display-login').textContent = this.auth.generateCaptcha();
        document.getElementById('captcha-display-register').textContent = this.auth.generateCaptcha();
    }

    updateBattleLog(message) {
        const log = document.getElementById('battle-log');
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.textContent = message;
        log.appendChild(entry);
        log.scrollTop = log.scrollHeight;
    }

    battleLogClean() {
        document.getElementById('battle-log').innerHTML = '';
    }

    // ============ 角色渲染 ============

    renderCharacterCanvas(canvasId, spriteKey, size) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        canvas.width = size;
        canvas.height = size;

        const config = SPRITES[spriteKey];
        if (config && config.type === 'pixel') {
            const ctx = canvas.getContext('2d');
            renderSpriteToCanvas(ctx, config, size, size);
        }
    }

    renderAllCharacterPreviews() {
        // 预渲染所有角色预览（在角色创建页面显示）
        // 这个在需要时调用
    }
}

// ============ 启动游戏 ============

document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    game.init();

    // 全局暴露，方便调试
    window.game = game;
});
