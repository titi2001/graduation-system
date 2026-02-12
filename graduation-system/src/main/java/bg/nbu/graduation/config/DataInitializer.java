package bg.nbu.graduation.config;

import bg.nbu.graduation.model.Position;
import bg.nbu.graduation.model.Role;
import bg.nbu.graduation.model.Student;
import bg.nbu.graduation.model.Teacher;
import bg.nbu.graduation.repository.StudentRepository;
import bg.nbu.graduation.repository.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private TeacherRepository teacherRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        // Create sample teachers
        if (teacherRepository.count() == 0) {
            Teacher teacher1 = new Teacher();
            teacher1.setName("Prof. Ivan Petrov");
            teacher1.setUsername("teacher1");
            teacher1.setPassword(passwordEncoder.encode("password123"));
            teacher1.setRole(Role.TEACHER);
            teacher1.setPosition(Position.PROFESSOR);
            teacherRepository.save(teacher1);
            
            Teacher teacher2 = new Teacher();
            teacher2.setName("Assoc. Prof. Maria Georgieva");
            teacher2.setUsername("teacher2");
            teacher2.setPassword(passwordEncoder.encode("password123"));
            teacher2.setRole(Role.TEACHER);
            teacher2.setPosition(Position.ASSOCIATE_PROFESSOR);
            teacherRepository.save(teacher2);
            
            System.out.println("✓ Sample teachers created:");
            System.out.println("  - Username: teacher1, Password: password123 (Professor)");
            System.out.println("  - Username: teacher2, Password: password123 (Associate Professor)");
        }
        
        // Create sample students
        if (studentRepository.count() == 0) {
            Student student1 = new Student();
            student1.setName("Georgi Dimitrov");
            student1.setUsername("student1");
            student1.setPassword(passwordEncoder.encode("password123"));
            student1.setRole(Role.STUDENT);
            student1.setFacultyNumber("F12345");
            studentRepository.save(student1);
            
            Student student2 = new Student();
            student2.setName("Elena Ivanova");
            student2.setUsername("student2");
            student2.setPassword(passwordEncoder.encode("password123"));
            student2.setRole(Role.STUDENT);
            student2.setFacultyNumber("F67890");
            studentRepository.save(student2);
            
            System.out.println("✓ Sample students created:");
            System.out.println("  - Username: student1, Password: password123 (F12345)");
            System.out.println("  - Username: student2, Password: password123 (F67890)");
        }
        
        System.out.println("\n=== Graduation System Started ===");
        System.out.println("Access the application at: http://localhost:8080");
        System.out.println("H2 Console: http://localhost:8080/h2-console");
        System.out.println("=================================\n");
    }
}
