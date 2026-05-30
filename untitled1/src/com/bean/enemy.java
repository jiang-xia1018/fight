package com.bean;

import java.util.Random;

public class enemy {
    private int hp;
    private int maxHp;
    private int atk;
    private int def;
    private String skill;
    private String name;
    private boolean defending;

    public boolean isDefending() {
        return defending;
    }

    public void setDefending(boolean defending) {
        this.defending = defending;
    }

    public enemy(String name) {
        this.name = name;
        switch (name) {
            case "初级战士":
                this.hp = 80;
                this.atk = 15;
                this.def = 10;
                this.skill = "猛击";
                break;
            case "敏捷刺客":
                this.hp = 60;
                this.atk = 20;
                this.def = 5;
                this.skill = "快速攻击";
                break;
            case "重装坦克":
                this.hp = 120;
                this.atk = 10;
                this.def = 20;
                this.skill = "防御姿态";
                break;
            case "神秘法师":
                this.hp = 70;
                this.atk = 25;
                this.def = 8;
                this.skill = "火球术";
                break;
        }
        this.maxHp = this.hp;
    }

    public enemy() {

    }

    public int getHp() {
        return hp;
    }

    public void setHp(int hp) {
        this.hp = hp;
    }

    public int getAtk() {
        return atk;
    }

    public void setAtk(int atk) {
        this.atk = atk;
    }

    public int getDef() {
        return def;
    }

    public void setDef(int def) {
        this.def = def;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getMaxHp() {
        return maxHp;
    }

    public void setMaxHp(int maxHp) {
        this.maxHp = maxHp;
    }

    public String getSkill() {
        return skill;
    }

    public void setSkill(String skill) {
        this.skill = skill;
    }

    public int attack() {
        Random r = new Random();
        int d = r.nextInt(101);

        if ("初级战士".equals(name) && d > 50) {
            System.out.println("【初级战士】使用了猛击，造成150%伤害！");
            return (int) (atk * 1.5);
        } else if ("敏捷刺客".equals(name) && d > 50) {
            System.out.println("【敏捷刺客】使用了快速攻击，连续2段伤害！");
            return atk;
        } else if ("重装坦克".equals(name) && d > 50) {
            System.out.println("【重装坦克】开启了防御姿态，下回合受伤减半！");
            this.defending=true;
            return 0;
        } else if ("神秘法师".equals(name) && d > 50) {
            System.out.println("【神秘法师】释放了火球术，造成180%伤害！");
            return (int) (atk * 1.8);
        } else {
            System.out.println(this.name + "使用了普通攻击");
            return atk;
        }
    }
    public void scaleStats(int streak) {
        this.hp += streak * 10;
        this.maxHp = this.hp;
        this.atk += streak * 3;
        this.def += streak * 2;
        System.out.println("【怪物成长】连胜" + streak + "场，怪物属性提升！HP+" + (streak * 10) + " ATK+" + (streak * 3) + " DEF+" + (streak * 2));
    }


}
