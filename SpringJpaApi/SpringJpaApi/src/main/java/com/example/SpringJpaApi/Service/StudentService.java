package com.example.SpringJpaApi.Service;
import com.example.SpringJpaApi.Model.Student;
import com.example.SpringJpaApi.Repo.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    StudentRepo r;


    public List<Student> getStudents() {
        return r.findAll();

    }

    public void addStudents(Student std) {
        r.save(std);
    }

    public void deleteStudentById(int id) {
        r.deleteById(id);
    }

    public void deleteAllStudents() {
        r.deleteAll();
    }

    public void updateStudents(Student std) {
        r.save(std);
    }

    public List<Student> getStudentByTechnology(String str) {
        return r.findByTech(str);
    }
}
