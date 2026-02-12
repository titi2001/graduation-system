package bg.nbu.graduation.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ThesisDTO {
    private Long id;
    
    @NotBlank(message = "Title is required")
    private String title;
    
    @NotBlank(message = "Content is required")
    private String content;
    
    private LocalDateTime uploadedAt;
    
    @NotNull(message = "Application ID is required")
    private Long applicationId;
    
    private String applicationTopic;
    
    private Double grade;
    
    private Long defenseId;
}
