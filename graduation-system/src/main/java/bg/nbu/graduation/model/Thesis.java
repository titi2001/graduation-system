package bg.nbu.graduation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "theses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Thesis {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    @NotBlank(message = "Title is required")
    private String title;
    
    @Column(nullable = false, length = 10000)
    @NotBlank(message = "Content is required")
    private String content;
    
    @Column(nullable = false)
    private LocalDateTime uploadedAt;
    
    @OneToOne
    @JoinColumn(name = "application_id", nullable = false)
    private ThesisApplication application;
    
    @OneToOne(mappedBy = "thesis", cascade = CascadeType.ALL)
    private Review review;
    
    @ManyToOne
    @JoinColumn(name = "defense_id")
    private Defense defense;
    
    @Column
    private Double grade;
    
    @PrePersist
    protected void onCreate() {
        uploadedAt = LocalDateTime.now();
    }
}
