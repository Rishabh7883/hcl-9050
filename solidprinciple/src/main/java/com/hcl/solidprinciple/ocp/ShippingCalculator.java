package com.hcl.solidprinciple.ocp;

public class ShippingCalculator {

    public double calculate(ShippingCost shipping, double weight) {
        return shipping.calculate(weight);
    }
}
