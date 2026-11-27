package com.example.Employee.Controller;


import com.example.Employee.Model.Employee;
import com.example.Employee.Service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class EmployeeController {
    @Autowired
    EmployeeService s;

    @GetMapping("Employees")
    public List<Employee> getAllEmployees() {
        return s.getAllEmployees();
    }
    @GetMapping("Employees/{id}")
    public Employee getEmployeeById(@PathVariable("id") int id) {
        return s.getEmployeeById(id);
    }
    @PostMapping("Employees")
    public String addEmployee(@RequestBody Employee emp) {
        return s.addEmployee(emp);
    }
    @PutMapping("Employees")
    public String updateEmployee(@RequestBody Employee emp) {
        return s.updateEmployee(emp);
    }

    @DeleteMapping("Employees/{id}")
    public String deleteEmployee(@PathVariable("id") int id) {
        return s.deleteEmployee(id);
    }
}
