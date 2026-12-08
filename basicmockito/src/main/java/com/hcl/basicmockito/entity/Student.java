package com.hcl.basicmockito.entity;

public class Student {
    private int id;
    private String name;
    private int age;
    private String email;

    public Student(int id, String name, int age,String email) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.email = email;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public int getAge() {
        return age;
    }

    public String getEmail() {
        return email;
    }
}
