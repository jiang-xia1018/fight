package com.bean;

import java.util.Random;
import java.util.Scanner;

public class player {
    private String name;
    private int hp;
    private int maxHp;
    private double atk;
    private int def;
    private int winCount;
    private String skill;
    private Scanner sc;
    public void setScanner(Scanner sc){
        this.sc=sc;
    }

    public player() {
    }

    public player(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getHp() {
        return hp;
    }

    public void setHp(int hp) {
        this.hp = hp;
    }

    public int getMaxHp() {
        return maxHp;
    }

    public void setMaxHp(int maxHp) {
        this.maxHp = maxHp;
    }

    public double getAtk() {
        return atk;
    }

    public void setAtk(double atk) {
        this.atk = atk;
    }

    public int getDef() {
        return def;
    }

    public void setDef(int def) {
        this.def = def;
    }

    public int getWinCount() {
        return winCount;
    }

    public String getSkill() {
        return skill;
    }

    public void setSkill(String skill) {
        this.skill = skill;
    }

    public void setWinCount(int winCount) {
        this.winCount = winCount;
    }
    public void boostStats() {
        this.maxHp += 30;
        this.hp = this.maxHp;
        this.atk += 5;
        this.def += 3;
        System.out.println("【成长】连胜三场！生命值+30，攻击力+5，防御力+3！");
        System.out.println("当前属性 -> HP:" + this.hp + " ATK:" + this.atk + " DEF:" + this.def);
    }

    public void add() {
//        Scanner sc=new Scanner(System.in);
        while (true) {
            System.out.println("分配点数到生命值（共20点）：");
            int hpPoint = sc.nextInt();
            System.out.println("分配点数到攻击力（剩余" + (20 - hpPoint) + "点）：");
            int atkPoint = sc.nextInt();
            System.out.println("分配点数到防御力（剩余" + (20 - hpPoint - atkPoint) + "点）：");
            int defPoint = sc.nextInt();
            if (hpPoint + atkPoint + defPoint != 20) {
                System.out.println("你分配的点数不等于20，请重新分配");
                continue;
            }
            this.maxHp = 100 + hpPoint * 10;
            this.hp = this.maxHp;
            this.atk = 10 + atkPoint * 2;
            this.def = 0 + defPoint * 1;
            break;
        }
    }

    public double skills() {
        System.out.println("请输入你要选择的攻击技能");
        System.out.println("1普通攻击");
        System.out.println("2强力一击");
        System.out.println("3生命汲取");
//        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        double damage=this.atk;
        switch (a) {
            case 1:
                System.out.println("你选择了普通攻击");
                damage=this.atk;
                break;

            case 2:
                System.out.println("你选择了强力一击");
                this.hp=this.hp-10;
                damage=this.atk*1.8;
                break;
            case 3:
                System.out.println("你选择了生命汲取");
                Random r=new Random();
                int b=r.nextInt(21);
                this.hp=this.hp+b;
                System.out.println("你回复了"+b+"点血量");
                damage=this.atk;
                break;
        }
        return damage;


    }
}
