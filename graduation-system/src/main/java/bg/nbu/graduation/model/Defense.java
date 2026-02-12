package bg.nbu.graduation.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "defenses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Defense {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private LocalDateTime defenseDate;
    
    @ManyToMany
    @JoinTable(
        name = "defense_teachers",
        joinColumns = @JoinColumn(name = "defense_id"),
        inverseJoinColumns = @JoinColumn(name = "teacher_id")
    )
    private List<Teacher> teachers;
    
    @OneToMany(mappedBy = "defense")
    private List<Thesis> theses;
}
