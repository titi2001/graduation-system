package bg.nbu.graduation.controller;

import bg.nbu.graduation.dto.StudentDTO;
import bg.nbu.graduation.dto.ThesisApplicationDTO;
import bg.nbu.graduation.dto.ThesisDTO;
import bg.nbu.graduation.repository.ThesisApplicationRepository;
import bg.nbu.graduation.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {
    
    @Autowired
    private ThesisApplicationService applicationService;
    
    @Autowired
    private StudentService studentService;
    
    @Autowired
    private ThesisService thesisService;
    
    @Autowired
    private ReviewService reviewService;
    
    @Autowired
    private DefenseService defenseService;
    
    @Autowired
    private ThesisApplicationRepository applicationRepository;
    
    // a. All approved thesis applications
    @GetMapping("/approved-applications")
    public ResponseEntity<List<ThesisApplicationDTO>> getApprovedApplications() {
        return ResponseEntity.ok(applicationService.getApprovedApplications());
    }
    
    // b. All thesis topics containing a specific keyword
    @GetMapping("/applications-by-keyword")
    public ResponseEntity<List<ThesisApplicationDTO>> getApplicationsByKeyword(
            @RequestParam String keyword) {
        return ResponseEntity.ok(applicationService.getApplicationsByTopicKeyword(keyword));
    }
    
    // c. All approved applications supervised by a specific teacher
    @GetMapping("/applications-by-supervisor/{supervisorId}")
    public ResponseEntity<List<ThesisApplicationDTO>> getApplicationsBySupervisor(
            @PathVariable Long supervisorId) {
        return ResponseEntity.ok(applicationService.getApprovedApplicationsBySupervisor(supervisorId));
    }
    
    // d. All students who graduated in a given period
    @GetMapping("/graduated-students")
    public ResponseEntity<List<StudentDTO>> getGraduatedStudents(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(studentService.getStudentsGraduatedBetween(startDate, endDate));
    }
    
    // e. All theses defended with a grade in a specific range
    @GetMapping("/theses-by-grade")
    public ResponseEntity<List<ThesisDTO>> getThesesByGradeRange(
            @RequestParam Double minGrade,
            @RequestParam Double maxGrade) {
        return ResponseEntity.ok(thesisService.getThesesByGradeRange(minGrade, maxGrade));
    }
    
    // f. Number of students who received negative reviews
    @GetMapping("/negative-reviews-count")
    public ResponseEntity<Map<String, Long>> getNegativeReviewsCount() {
        Long count = reviewService.getNegativeReviewsCount();
        Map<String, Long> response = new HashMap<>();
        response.put("count", count);
        return ResponseEntity.ok(response);
    }
    
    // g. Average number of students per defense in a given period
    @GetMapping("/average-students-per-defense")
    public ResponseEntity<Map<String, Double>> getAverageStudentsPerDefense(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        Double average = defenseService.getAverageStudentsPerDefense(startDate, endDate);
        Map<String, Double> response = new HashMap<>();
        response.put("average", average);
        return ResponseEntity.ok(response);
    }
    
    // h. Number of successfully defended theses for a specific teacher
    @GetMapping("/successful-defenses-by-teacher/{teacherId}")
    public ResponseEntity<Map<String, Long>> getSuccessfulDefensesByTeacher(
            @PathVariable Long teacherId) {
        Long count = applicationRepository.countSuccessfulDefensesByTeacher(teacherId);
        Map<String, Long> response = new HashMap<>();
        response.put("count", count);
        return ResponseEntity.ok(response);
    }
}
