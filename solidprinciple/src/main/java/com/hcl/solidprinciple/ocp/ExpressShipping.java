package com.hcl.solidprinciple.ocp;

public class ExpressShipping implements ShippingCost {
    public double calculate(double weight) {
        return weight * 20;
    }
}
