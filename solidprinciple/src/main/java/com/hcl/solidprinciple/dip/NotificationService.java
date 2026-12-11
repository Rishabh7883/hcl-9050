package com.hcl.solidprinciple.dip;

public class NotificationService {

    private Notifier notifier;

    public NotificationService(Notifier notifier) {
        this.notifier = notifier;
    }

    public void notifyUser() {
        notifier.send("Welcome User");
    }
}
