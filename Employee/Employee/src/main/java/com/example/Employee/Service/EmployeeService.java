package com.example.Employee.Service;

import com.example.Employee.Model.Employee;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class EmployeeService {

        List<Employee> list = new ArrayList<>(
                Arrays.asList(
                        new Employee(1, "Moni", "IT", 30000),
                        new Employee(2, "Nimo", "HR", 25000)
                )
        );

    public List<Employee> getAllEmployees() {
        return list;
    }

    public Employee getEmployeeById(int id) {
        for (Employee emp : list) {
            if (emp.getId() == id) {
                return emp;
            }
        }
        return null;
    }

    public String addEmployee(Employee emp) {
        list.add(emp);
        return "Employee added successfully";
    }

    public String updateEmployee(Employee emp) {
        for (int i = 0; i < list.size(); i++) {
            if (list.get(i).getId() == emp.getId()) {
                list.set(i, emp);
                return "Employee updated successfully";
            }
        }
        return "No such employee found";
    }

    public String deleteEmployee(int id) {
        boolean removed = list.removeIf(emp -> emp.getId() == id);
        return removed ? "Employee deleted successfully" : "No such employee found";
    }
    }

