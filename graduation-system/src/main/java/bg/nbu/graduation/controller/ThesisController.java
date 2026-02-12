package bg.nbu.graduation.controller;

import bg.nbu.graduation.dto.ThesisDTO;
import bg.nbu.graduation.service.ThesisService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/theses")
@CrossOrigin(origins = "*")
public class ThesisController {
    
    @Autowired
    private ThesisService thesisService;
    
    @GetMapping
    public ResponseEntity<List<ThesisDTO>> getAllTheses() {
        return ResponseEntity.ok(thesisService.getAllTheses());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ThesisDTO> getThesisById(@PathVariable Long id) {
        return ResponseEntity.ok(thesisService.getThesisById(id));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ThesisDTO> createThesis(@Valid @RequestBody ThesisDTO dto) {
        return new ResponseEntity<>(thesisService.createThesis(dto), HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ThesisDTO> updateThesis(
            @PathVariable Long id, 
            @Valid @RequestBody ThesisDTO dto) {
        return ResponseEntity.ok(thesisService.updateThesis(id, dto));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<Void> deleteThesis(@PathVariable Long id) {
        thesisService.deleteThesis(id);
        return ResponseEntity.noContent().build();
    }
    
    @PutMapping("/{id}/grade")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<ThesisDTO> setGrade(
            @PathVariable Long id, 
            @RequestParam Double grade) {
        return ResponseEntity.ok(thesisService.setGrade(id, grade));
    }
}
