package com.hcl.solidprinciple.srp;

public class UserService {

    UserValidator validator;
    UserRepository repository;
    Notifier notifier;

    public UserService(UserValidator v, UserRepository r, Notifier n) {
        validator = v;
        repository = r;
        notifier = n;
    }

    public void register(String email, String password) {
        validator.validate(email);
        repository.save(email, password);
        notifier.sendEmail(email);
    }
}
