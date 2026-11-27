package com.example.SpringJpaApi.Repo;
import com.example.SpringJpaApi.Model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepo extends JpaRepository<Student, Integer> {

    List<Student> findByTech(String tech);
}
