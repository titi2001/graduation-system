package bg.nbu.graduation.controller;

import bg.nbu.graduation.dto.DefenseDTO;
import bg.nbu.graduation.service.DefenseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/defenses")
@CrossOrigin(origins = "*")
@PreAuthorize("hasRole('TEACHER')")
public class DefenseController {
    
    @Autowired
    private DefenseService defenseService;
    
    @GetMapping
    public ResponseEntity<List<DefenseDTO>> getAllDefenses() {
        return ResponseEntity.ok(defenseService.getAllDefenses());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<DefenseDTO> getDefenseById(@PathVariable Long id) {
        return ResponseEntity.ok(defenseService.getDefenseById(id));
    }
    
    @PostMapping
    public ResponseEntity<DefenseDTO> createDefense(@Valid @RequestBody DefenseDTO dto) {
        return new ResponseEntity<>(defenseService.createDefense(dto), HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<DefenseDTO> updateDefense(
            @PathVariable Long id, 
            @Valid @RequestBody DefenseDTO dto) {
        return ResponseEntity.ok(defenseService.updateDefense(id, dto));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDefense(@PathVariable Long id) {
        defenseService.deleteDefense(id);
        return ResponseEntity.noContent().build();
    }
}
