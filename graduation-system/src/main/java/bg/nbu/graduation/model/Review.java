package bg.nbu.graduation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "reviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Review {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 3000)
    @NotBlank(message = "Review text is required")
    private String reviewText;
    
    @Column(nullable = false)
    private Boolean isPositive;
    
    @Column(nullable = false)
    private LocalDateTime submittedAt;
    
    @OneToOne
    @JoinColumn(name = "thesis_id", nullable = false)
    private Thesis thesis;
    
    @ManyToOne
    @JoinColumn(name = "reviewer_id", nullable = false)
    private Teacher reviewer;
    
    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
    }
}
