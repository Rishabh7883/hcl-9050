package com.hcl;

public class Employee {

    public int calculateSalary(int basicSalary, int bonus) {
        return basicSalary + bonus;
    }

    public boolean isEligible(int age) {
        return age >= 18;
    }

    public String getName(String name) {
        return name.toUpperCase();
    }
}