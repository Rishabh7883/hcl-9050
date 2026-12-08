package com.hcl.basicmockito.repository;

import java.util.Optional;

import com.hcl.basicmockito.entity.Student;

public interface StudentRepository {
    Student save(Student student);
    Optional<Student> existsByEmail(String email);
    boolean deleteById(int id);
}
