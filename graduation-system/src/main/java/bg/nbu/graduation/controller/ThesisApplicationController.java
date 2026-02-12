package bg.nbu.graduation.controller;

import bg.nbu.graduation.dto.ThesisApplicationDTO;
import bg.nbu.graduation.service.ThesisApplicationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ThesisApplicationController {
    
    @Autowired
    private ThesisApplicationService applicationService;
    
    @GetMapping
    public ResponseEntity<List<ThesisApplicationDTO>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ThesisApplicationDTO> getApplicationById(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.getApplicationById(id));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<ThesisApplicationDTO> createApplication(
            @Valid @RequestBody ThesisApplicationDTO dto) {
        return new ResponseEntity<>(applicationService.createApplication(dto), HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<ThesisApplicationDTO> updateApplication(
            @PathVariable Long id, 
            @Valid @RequestBody ThesisApplicationDTO dto) {
        return ResponseEntity.ok(applicationService.updateApplication(id, dto));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<Void> deleteApplication(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return ResponseEntity.noContent().build();
    }
    
    @PutMapping("/{id}/approve")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<ThesisApplicationDTO> approveApplication(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.approveApplication(id));
    }
    
    @PutMapping("/{id}/reject")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<ThesisApplicationDTO> rejectApplication(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.rejectApplication(id));
    }
}
