package bg.nbu.graduation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "students")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
@AllArgsConstructor
public class Student extends User {
    
    @Column(nullable = false, unique = true)
    @NotBlank(message = "Faculty number is required")
    private String facultyNumber;
    
    @OneToOne(mappedBy = "student", cascade = CascadeType.ALL)
    private ThesisApplication thesisApplication;
    
    public Student(String name, String username, String password, String facultyNumber) {
        super(null, name, username, password, Role.STUDENT);
        this.facultyNumber = facultyNumber;
    }
}
