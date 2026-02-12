package bg.nbu.graduation.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DefenseDTO {
    private Long id;
    
    @NotNull(message = "Defense date is required")
    private LocalDateTime defenseDate;
    
    private List<Long> teacherIds;
    
    private List<String> teacherNames;
    
    private List<Long> thesisIds;
}
