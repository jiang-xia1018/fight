package com.bean;

import java.util.Random;

public class user {
    private String id;
    private String username;
    private String password;
    private boolean status;

    public user() {
        id = creatID();
        status = true;
    }

    public user(String username, String password) {
        id = creatID();
        this.username = username;
        this.password = password;
        status = true;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public boolean isStatus() {
        return status;
    }

    public void setStatus(boolean status) {
        this.status = status;
    }

    public String creatID() {
        StringBuilder sb = new StringBuilder("jiaxia");
        Random r = new Random();
        for (int i = 0; i < 5; i++) {
            int num = r.nextInt(10);
            sb.append(num);
        }
        return sb.toString();
    }

}
