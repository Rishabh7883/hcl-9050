package com.hcl;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import org.junit.Test;

public class EmployeeTest {

    Employee employee = new Employee();

    @Test
    public void testCalculateSalary() {
        assertEquals(30000, employee.calculateSalary(25000, 5000));
    }

    @Test
    public void testIsEligible() {
        assertTrue(employee.isEligible(21));
    }

    @Test
    public void testGetName() {
        assertEquals("RISHABH", employee.getName("Rishabh"));
    }
}