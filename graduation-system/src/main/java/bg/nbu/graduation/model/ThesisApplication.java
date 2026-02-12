package bg.nbu.graduation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "thesis_applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ThesisApplication {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    @NotBlank(message = "Topic is required")
    private String topic;
    
    @Column(nullable = false, length = 2000)
    @NotBlank(message = "Goal is required")
    private String goal;
    
    @Column(nullable = false, length = 3000)
    @NotBlank(message = "Tasks are required")
    private String tasks;
    
    @Column(nullable = false, length = 1000)
    @NotBlank(message = "Technologies are required")
    private String technologies;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApplicationStatus status = ApplicationStatus.PENDING;
    
    @Column(nullable = false)
    private LocalDateTime submittedAt;
    
    @OneToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;
    
    @ManyToOne
    @JoinColumn(name = "supervisor_id", nullable = false)
    private Teacher supervisor;
    
    @OneToOne(mappedBy = "application", cascade = CascadeType.ALL)
    private Thesis thesis;
    
    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
        if (status == null) {
            status = ApplicationStatus.PENDING;
        }
    }
}
