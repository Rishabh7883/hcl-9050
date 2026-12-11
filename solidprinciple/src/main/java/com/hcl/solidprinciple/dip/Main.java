package com.hcl.solidprinciple.dip;

public class Main {
    public static void main(String[] args) {

        Notifier notifier = new FakeNotifier();

        NotificationService service =
                new NotificationService(notifier);

        service.notifyUser();
    }
}
