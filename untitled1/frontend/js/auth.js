/**
 * 认证模块 - 登录、注册、用户管理
 * 对应 Java: login.java + user.java
 * 数据存储: localStorage
 */

const STORAGE_KEY = 'fighting_game_users';
const CURRENT_USER_KEY = 'fighting_game_current_user';

class Auth {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = null;
    }

    // ============ 数据持久化 ============

    loadUsers() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('加载用户数据失败:', e);
            return [];
        }
    }

    saveUsers() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.users));
        } catch (e) {
            console.error('保存用户数据失败:', e);
        }
    }

    // ============ ID 生成 ============

    generateId() {
        let id = 'heima';
        for (let i = 0; i < 5; i++) {
            id += Math.floor(Math.random() * 10);
        }
        return id;
    }

    // ============ 验证码生成 ============

    generateCaptcha() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        const digits = '0123456789';
        let code = [];
        const digitPos = Math.floor(Math.random() * 5);

        for (let i = 0; i < 5; i++) {
            if (i === digitPos) {
                code.push(digits[Math.floor(Math.random() * 10)]);
            } else {
                code.push(chars[Math.floor(Math.random() * chars.length)]);
            }
        }
        return code.join('');
    }

    // ============ 验证规则 ============

    validateUsername(username) {
        // 长度 3-16
        if (username.length < 3 || username.length > 16) {
            return { valid: false, message: '用户名长度必须在 3-16 位之间' };
        }
        // 只能字母+数字，不能纯数字
        const hasLetter = /[a-zA-Z]/.test(username);
        const hasOther = /[^a-zA-Z0-9]/.test(username);
        const isAllDigits = /^\d+$/.test(username);

        if (isAllDigits) {
            return { valid: false, message: '用户名不能是纯数字' };
        }
        if (!hasLetter) {
            return { valid: false, message: '用户名必须包含字母' };
        }
        if (hasOther) {
            return { valid: false, message: '用户名只能由字母和数字组成' };
        }
        return { valid: true };
    }

    validatePassword(password) {
        // 长度 3-8
        if (password.length < 3 || password.length > 8) {
            return { valid: false, message: '密码长度必须在 3-8 位之间' };
        }
        // 必须包含字母+数字
        const hasLetter = /[a-zA-Z]/.test(password);
        const hasDigit = /\d/.test(password);
        const hasOther = /[^a-zA-Z0-9]/.test(password);

        if (!hasLetter || !hasDigit) {
            return { valid: false, message: '密码必须由字母和数字组成' };
        }
        if (hasOther) {
            return { valid: false, message: '密码不能包含特殊字符' };
        }
        return { valid: true };
    }

    // ============ 查找用户 ============

    findUser(username) {
        return this.users.find(u => u.username === username);
    }

    // ============ 注册 ============

    register(username, password) {
        // 检查用户名唯一
        if (this.findUser(username)) {
            return { success: false, message: '该用户名已被注册' };
        }

        const user = {
            id: this.generateId(),
            username: username,
            password: password,
            status: true, // true = 正常, false = 锁定
        };

        this.users.push(user);
        this.saveUsers();
        this.currentUser = user;
        return { success: true, message: '注册成功！', user };
    }

    // ============ 登录 ============

    login(username, password, captchaInput, captchaExpected) {
        // 检查用户存在
        const user = this.findUser(username);
        if (!user) {
            return { success: false, message: '用户名未注册，请先注册', needRegister: true };
        }

        // 检查锁定
        if (!user.status) {
            return { success: false, message: `用户 ${username} 已经锁定，请联系江夏，电话：18625986065`, locked: true };
        }

        // 检查验证码
        if (captchaInput !== captchaExpected) {
            return { success: false, message: '验证码输入错误，请重新输入', captchaError: true };
        }

        // 检查密码
        if (user.password !== password) {
            user.loginAttempts = (user.loginAttempts || 0) + 1;
            if (user.loginAttempts >= 3) {
                user.status = false;
                this.saveUsers();
                return { success: false, message: `密码连续输错3次，账号已锁定！请联系江夏，电话：18625986065`, locked: true };
            }
            this.saveUsers();
            const remaining = 3 - user.loginAttempts;
            return { success: false, message: `密码错误，还剩 ${remaining} 次机会`, wrongPassword: true };
        }

        // 登录成功
        user.loginAttempts = 0;
        this.saveUsers();
        this.currentUser = user;
        return { success: true, message: `登录成功，欢迎回来 ${username}！`, user };
    }

    // ============ 登出 ============

    logout() {
        this.currentUser = null;
    }

    // ============ 获取当前用户 ============

    getCurrentUsername() {
        return this.currentUser ? this.currentUser.username : null;
    }
}
