package com.hcl.solidprinciple.ocp;

public class StandardShipping implements ShippingCost {
    public double calculate(double weight) {
        return weight * 10;
    }
}
