package com.hcl.solidprinciple.srp;

public class UserValidator {
    public void validate(String email) {
        if (email.contains("@") == false) {
            throw new RuntimeException("Invalid email");
        }
    }
}
