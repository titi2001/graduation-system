package bg.nbu.graduation.dto;

import bg.nbu.graduation.model.ApplicationStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ThesisApplicationDTO {
    private Long id;
    
    @NotBlank(message = "Topic is required")
    private String topic;
    
    @NotBlank(message = "Goal is required")
    private String goal;
    
    @NotBlank(message = "Tasks are required")
    private String tasks;
    
    @NotBlank(message = "Technologies are required")
    private String technologies;
    
    private ApplicationStatus status;
    
    private LocalDateTime submittedAt;
    
    @NotNull(message = "Student ID is required")
    private Long studentId;
    
    private String studentName;
    
    @NotNull(message = "Supervisor ID is required")
    private Long supervisorId;
    
    private String supervisorName;
}
