package ui;

import com.bean.enemy;
import com.bean.player;


import java.util.Random;
import java.util.Scanner;


public class main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        login l = new login();
        l.setScanner(sc);
        l.start();


        String[] names = {"初级战士", "敏捷刺客", "重装坦克", "神秘法师"};
        Random r = new Random();

//        以下是验证enemy类创建好了吗
//        System.out.println("敌人：" + e.getName());
//        System.out.println("生命值：" + e.getHp() + "/" + e.getMaxHp());
//        System.out.println("攻击力：" + e.getAtk());
//        System.out.println("防御力：" + e.getDef());
//        System.out.println("技能：" + e.getSkill());
        player p = new player();
        p.setScanner(sc);
        p.add();
        p.setName(l.getCurrentUsername());
        int turn = 1;
        int win = 0;
        System.out.println("你当前的hp" + p.getHp() + "，防御力" + p.getDef() + "，攻击力为" + p.getAtk());
        outer:while (true) {
            int round=1;


            int index = r.nextInt(4);
            enemy e = new enemy(names[index]);
            e.scaleStats(win);


            int currenthp = p.getHp();


            while (p.getHp() > 0 && e.getHp() > 0) {


                System.out.println("你遇到了新手村的第" + turn + "个敌人");
                System.out.println("他是" + e.getName() + "," + e.getName() + "的各种属性为hp：" + e.getHp() + "防御力:" + e.getDef() + "攻击力:" + e.getAtk());

                System.out.println("第" + round + "回合");
                System.out.println("玩家回合");
                System.out.println("玩家现在的hp：" + p.getHp() + "敌人现在的hp为：" + e.getHp());
                double d = p.skills();
                double realDamage = d - e.getDef();
                if (e.isDefending()) {                    // 新增：防御姿态生效
                    realDamage = realDamage / 2;
                    System.out.println("🛡️ 重装坦克的防御姿态使伤害减半！");
                    e.setDefending(false);                // 重置，只持续一回合
                }
                if (realDamage > 0) {                              // ← 改用 realDamage
                    e.setHp(e.getHp() - (int) realDamage);
                } else {
                    e.setHp(e.getHp() - 1);
                }
                System.out.println("敌人当前的hp：" + e.getHp());
                if (e.getHp() <= 0) {
                    System.out.println("\n你击败了【" + e.getName() + "】！");
                    p.setHp(p.getHp() + r.nextInt(21) + 20);
                    if (win != 0) {
                        if ((win) % 3 == 0) {
                            p.boostStats();
                        }
                    }

                    System.out.println("当前胜场为" + win);
                    win++;
                    turn++;
                    System.out.println("请输入是否继续y/n");
                    String s = sc.next();
                    if (s.equals("y")) {

                        continue outer;
                    } else if (s.equals("n")) {
                        System.out.println("你闯到了第" + turn + "关");
                        break outer;
                    }


                }
                System.out.println("对手回合");
                int ed = e.attack();
                if (ed - p.getDef() > 0) {
                    p.setHp(p.getHp() - (int) (ed - p.getDef()));

                } else {
                    p.setHp(p.getHp() - 1);
                }
                if (p.getHp() <= 0) {
                    System.out.println("你战败了");
                    break outer;
                }

                round++;


            }


        }
    }
}
