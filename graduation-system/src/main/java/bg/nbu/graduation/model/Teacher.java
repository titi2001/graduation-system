package bg.nbu.graduation.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import java.util.List;

@Entity
@Table(name = "teachers")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
@AllArgsConstructor
public class Teacher extends User {
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Position position;
    
    @OneToMany(mappedBy = "supervisor")
    private List<ThesisApplication> supervisedApplications;
    
    @OneToMany(mappedBy = "reviewer")
    private List<Review> reviews;
    
    @ManyToMany(mappedBy = "teachers")
    private List<Defense> defenses;
    
    public Teacher(String name, String username, String password, Position position) {
        super(null, name, username, password, Role.TEACHER);
        this.position = position;
    }
}
