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
public class ReviewDTO {
    private Long id;
    
    @NotBlank(message = "Review text is required")
    private String reviewText;
    
    @NotNull(message = "Positive/negative conclusion is required")
    private Boolean isPositive;
    
    private LocalDateTime submittedAt;
    
    @NotNull(message = "Thesis ID is required")
    private Long thesisId;
    
    @NotNull(message = "Reviewer ID is required")
    private Long reviewerId;
    
    private String reviewerName;
}
