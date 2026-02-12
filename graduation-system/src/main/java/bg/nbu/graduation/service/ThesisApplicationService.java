package bg.nbu.graduation.service;

import bg.nbu.graduation.dto.ThesisApplicationDTO;
import bg.nbu.graduation.exception.ResourceNotFoundException;
import bg.nbu.graduation.model.ApplicationStatus;
import bg.nbu.graduation.model.Student;
import bg.nbu.graduation.model.Teacher;
import bg.nbu.graduation.model.ThesisApplication;
import bg.nbu.graduation.repository.StudentRepository;
import bg.nbu.graduation.repository.TeacherRepository;
import bg.nbu.graduation.repository.ThesisApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ThesisApplicationService {
    
    @Autowired
    private ThesisApplicationRepository applicationRepository;
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private TeacherRepository teacherRepository;
    
    public List<ThesisApplicationDTO> getAllApplications() {
        return applicationRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ThesisApplicationDTO getApplicationById(Long id) {
        ThesisApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        return convertToDTO(application);
    }
    
    public ThesisApplicationDTO createApplication(ThesisApplicationDTO dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Teacher supervisor = teacherRepository.findById(dto.getSupervisorId())
                .orElseThrow(() -> new ResourceNotFoundException("Supervisor not found"));
        
        ThesisApplication application = new ThesisApplication();
        application.setTopic(dto.getTopic());
        application.setGoal(dto.getGoal());
        application.setTasks(dto.getTasks());
        application.setTechnologies(dto.getTechnologies());
        application.setStudent(student);
        application.setSupervisor(supervisor);
        application.setStatus(ApplicationStatus.PENDING);
        
        ThesisApplication saved = applicationRepository.save(application);
        return convertToDTO(saved);
    }
    
    public ThesisApplicationDTO updateApplication(Long id, ThesisApplicationDTO dto) {
        ThesisApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        
        application.setTopic(dto.getTopic());
        application.setGoal(dto.getGoal());
        application.setTasks(dto.getTasks());
        application.setTechnologies(dto.getTechnologies());
        
        if (dto.getSupervisorId() != null) {
            Teacher supervisor = teacherRepository.findById(dto.getSupervisorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Supervisor not found"));
            application.setSupervisor(supervisor);
        }
        
        ThesisApplication updated = applicationRepository.save(application);
        return convertToDTO(updated);
    }
    
    public void deleteApplication(Long id) {
        ThesisApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        applicationRepository.delete(application);
    }
    
    public ThesisApplicationDTO approveApplication(Long id) {
        ThesisApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        application.setStatus(ApplicationStatus.APPROVED);
        ThesisApplication updated = applicationRepository.save(application);
        return convertToDTO(updated);
    }
    
    public ThesisApplicationDTO rejectApplication(Long id) {
        ThesisApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        application.setStatus(ApplicationStatus.REJECTED);
        ThesisApplication updated = applicationRepository.save(application);
        return convertToDTO(updated);
    }
    
    public List<ThesisApplicationDTO> getApprovedApplications() {
        return applicationRepository.findByStatus(ApplicationStatus.APPROVED).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<ThesisApplicationDTO> getApplicationsByTopicKeyword(String keyword) {
        return applicationRepository.findByTopicContaining(keyword).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<ThesisApplicationDTO> getApprovedApplicationsBySupervisor(Long supervisorId) {
        return applicationRepository.findApprovedApplicationsBySupervisor(supervisorId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private ThesisApplicationDTO convertToDTO(ThesisApplication application) {
        ThesisApplicationDTO dto = new ThesisApplicationDTO();
        dto.setId(application.getId());
        dto.setTopic(application.getTopic());
        dto.setGoal(application.getGoal());
        dto.setTasks(application.getTasks());
        dto.setTechnologies(application.getTechnologies());
        dto.setStatus(application.getStatus());
        dto.setSubmittedAt(application.getSubmittedAt());
        dto.setStudentId(application.getStudent().getId());
        dto.setStudentName(application.getStudent().getName());
        dto.setSupervisorId(application.getSupervisor().getId());
        dto.setSupervisorName(application.getSupervisor().getName());
        return dto;
    }
}
