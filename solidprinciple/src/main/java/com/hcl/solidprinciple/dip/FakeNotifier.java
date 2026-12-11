package com.hcl.solidprinciple.dip;

public class FakeNotifier implements Notifier {

    public void send(String message) {
        System.out.println("Fake notification: " + message);
    }
}
