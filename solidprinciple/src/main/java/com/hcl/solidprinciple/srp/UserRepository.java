package com.hcl.solidprinciple.srp;

public class UserRepository {
    public void save(String email, String password) {
        System.out.println("User saved: " + email);
    }
}
