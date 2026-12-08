package com.hcl.basicmockito;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;

import com.hcl.basicmockito.entity.Student;
import com.hcl.basicmockito.repository.StudentRepository;
import com.hcl.basicmockito.service.StudentService;

@SpringBootTest
@ExtendWith(MockitoExtension.class)
class BasicmockitoApplicationTests {

	@Mock
	StudentRepository studentRepository;

	@InjectMocks
	StudentService studentService;

	@Test
	void contextLoads() {
	}

	@Test
	public void testAddStudent() {
		Student student = new Student(1,"Rishabh",21,"rishabh@example.com");
	    when(studentRepository.save(student)).thenReturn(student);
		Student result= studentService.save(student);
		assertEquals(student, result);

	}

	@Test
    public void testFindByEmail() {
    String email = "rishabh@example.com";
    Student student = new Student(1, "Rishabh", 21, email);

    when(studentRepository.existsByEmail(email)).thenReturn(Optional.of(student));

    Optional<Student> result = studentService.findByEmail(email);

    assertEquals(student, result.get());
   }

   @Test 
   public void testDeleteById(){
	int id=1;
	when(studentRepository.deleteById(id)).thenReturn(true);
	boolean result=studentService.deleteById(id);
	assertEquals(true,result);
   }
}
