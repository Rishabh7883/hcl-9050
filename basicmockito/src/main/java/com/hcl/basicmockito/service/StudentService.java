package com.hcl.basicmockito.service;

import java.util.Optional;

import com.hcl.basicmockito.entity.Student;
import com.hcl.basicmockito.repository.StudentRepository;

public class StudentService {

    StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }
    
    
    public Student save(Student student) {
        return studentRepository.save(student);
    }

    public Optional<Student> findByEmail(String email) {
        return studentRepository.existsByEmail(email);
    }

    public boolean deleteById(int id) {
        return studentRepository.deleteById(id);
    }
}
