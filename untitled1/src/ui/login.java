package ui;

import com.bean.user;

import java.io.*;

import java.util.ArrayList;
import java.util.Random;
import java.util.Scanner;

public class login {
    private String currentUsername;// 新增：保存当前登录/注册的用户名
    private Scanner sc;
    private static final String FILE_PATH = "users.txt";

    public String getCurrentUsername() {  // 新增：供外部获取
        return currentUsername;
    }
    public void setScanner(Scanner sc){
        this.sc=sc;
    }

    public void start() {
        ArrayList<user> list = loadUsers();
        while (true) {
            System.out.println("╔════════════════════════════════╗");
            System.out.println("    🎮 欢迎来到文字格斗游戏 🎮   ");
            System.out.println("╚════════════════════════════════╝");
            System.out.println("请选择操作：1登录 2注册 3退出");
//            Scanner sc = new Scanner(System.in);
            String choose = sc.next();
            switch (choose) {
                case "1" -> Log(list);
                case "2" -> Register(list);
                case "3" -> {
                    System.out.println("用户选择了退出操作");
                    System.exit(0);
                }
                default -> System.out.println("用户输入的操作有误，请重输");
            }
            if (currentUsername != null) {
                break;
            }
        }

    }

    public void Log(ArrayList<user> list) {
        System.out.println("用户选择了登录操作");
//        Scanner sc = new Scanner(System.in);
        System.out.println("请输入你的用户名");
        String a = sc.next();

        // 检查用户是否存在
        if (!contains(list, a)) {
            System.out.println("该用户还未注册，请先注册");
            Register(list);
            return;
        }

        // 找到用户
        user found = null;
        for (user u : list) {
            if (u.getUsername().equals(a)) {
                found = u;
                break;
            }
        }

        // 检查是否被锁定
        if (!found.isStatus()) {
            saveUsers(list);
            System.out.println("用户" + a + "已经锁定，请联系江夏");
            return;
        }

        // 登录验证，最多3次
        for (int i = 0; i < 3; i++) {
            System.out.println("请输入你的密码");
            String b = sc.next();

            // 生成验证码
            String code = createCode();
            System.out.println("验证码为：" + code);
            System.out.println("请输入验证码");
            String inputCode = sc.next();

            if (!inputCode.equals(code)) {
                System.out.println("验证码输入错误，请重新输入");
                continue;
            }

            if (found.getPassword().equals(b)) {
                System.out.println("登录成功，欢迎回来 " + a);
                this.currentUsername = a;
                return;

            } else {
                System.out.println("密码错误，你还有" + (2 - i) + "次机会");
            }
        }

        // 3次都失败，锁定账号
        found.setStatus(false);
        System.out.println("密码连续输错3次，账号已锁定，请联系江夏，电话：18625986065");
    }

    public void Register(ArrayList<user> list) {
        System.out.println("用户选择了注册操作");
        user u = new user();
//        Scanner sc = new Scanner(System.in);
        String a;
        while (true) {
            System.out.println("请输入用户名");
            a = sc.next();
            if (!check(3, 16, a)) {
                System.out.println("用户名长度必须在 3-16 位");
                System.out.println("你输入的数据有误，请重输");
                continue;
            }
            if (!checkchar(a)) {
                System.out.println("用户名必须只能由字母、数字组成，不能是纯数字，也不能有其他符号");
                System.out.println("你输入的数据有误，请重输");
                continue;
            }
            break;
        }
        u.setUsername(a);
        System.out.println("请输入你要设置的密码");
        String b;
        while (true) {
            b = sc.next();
            if (!checkpwd(b, 8, 3)) {
                System.out.println("你输入的密码不在3-8位中，请重设");
                continue;
//                判断密码长度
            }
//            判断密码是否含有别的字符
            if (!checkpwd2(b)) {
                System.out.println("你输入的密码含有别的字符");
                continue;
            }

            break;

        }
        while (true) {
            System.out.println("请再次输入密码");
            String c = sc.next();
            if (b.equals(c)) {
                System.out.println("两次输入的密码一致");
                break;
            } else {
                System.out.println("两次输入的密码不一致");
            }

        }
        u.setPassword(b);
        list.add(u);
        saveUsers(list);
        this.currentUsername=a;
        System.out.println("注册成功，用户名：" + a);
    }

    //检查用户输入的字符串是否符合要求
    public boolean check(int minlen, int maxlen, String str) {
//        if(str.length()<=maxlen&&str.length()>=minlen){
//            return true;
//        }else{
//            return false;
//        }
//    }
        return str.length() <= maxlen && str.length() >= minlen;
    }

    public static boolean checkchar(String str) {
        int count = 0;
        int countchar = 0;
        int othercount = 0;
        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (c >= '0' && c <= '9') {
                count++;
            } else if (c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z') {
                countchar++;
            } else {
                othercount++;
            }


        }
        return (count >= 0 && countchar > 0 && othercount == 0);
    }

    //        判断带的返回值
//    现在判断密码是否合理
    public static boolean checkpwd(String str, int max, int min) {
        return str.length() <= max && str.length() >= min;

    }

    public static boolean checkpwd2(String str) {
        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z') {
                return true;
            }
        }
        return false;
    }

    public static boolean contains(ArrayList<user> list, String username) {
        for (user u : list) {
            if (u.getUsername().equals(username)) {
                return true;
            }
        }
        return false;
    }

    // 生成验证码：5位，4个字母+1个数字
    public static String createCode() {
        Random r = new Random();
        char[] code = new char[5];
        int digitIndex = r.nextInt(5); // 随机决定数字放在哪个位置

        for (int i = 0; i < 5; i++) {
            if (i == digitIndex) {
                code[i] = (char) (r.nextInt(10) + '0'); // 数字 0-9
            } else {
                if (r.nextBoolean()) {
                    code[i] = (char) (r.nextInt(26) + 'a'); // 小写字母
                } else {
                    code[i] = (char) (r.nextInt(26) + 'A'); // 大写字母
                }
            }
        }
        return new String(code);
    }
    private ArrayList<user> loadUsers() {
        ArrayList<user> list = new ArrayList<>();
        File file = new File(FILE_PATH);
        if (!file.exists()) {
            return list;   // 文件不存在，返回空列表
        }
        try (BufferedReader br = new BufferedReader(new FileReader(file))) {
            String line;
            while ((line = br.readLine()) != null) {
                String[] parts = line.split(",");
                if (parts.length == 4) {
                    user u = new user();
                    u.setId(parts[0]);
                    u.setUsername(parts[1]);
                    u.setPassword(parts[2]);
                    u.setStatus(Boolean.parseBoolean(parts[3]));
                    list.add(u);
                }
            }
        } catch (IOException e) {
            System.out.println("读取用户文件失败: " + e.getMessage());
        }
        return list;
    }

    // 保存用户列表到文件
    private void saveUsers(ArrayList<user> list) {
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(FILE_PATH))) {
            for (user u : list) {
                bw.write(u.getId() + "," + u.getUsername() + "," + u.getPassword() + "," + u.isStatus());
                bw.newLine();
            }
        } catch (IOException e) {
            System.out.println("保存用户文件失败: " + e.getMessage());
        }
    }

}
