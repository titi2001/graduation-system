package bg.nbu.graduation.service;

import bg.nbu.graduation.dto.ThesisDTO;
import bg.nbu.graduation.exception.ResourceNotFoundException;
import bg.nbu.graduation.model.Thesis;
import bg.nbu.graduation.model.ThesisApplication;
import bg.nbu.graduation.repository.ThesisApplicationRepository;
import bg.nbu.graduation.repository.ThesisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ThesisService {
    
    @Autowired
    private ThesisRepository thesisRepository;
    
    @Autowired
    private ThesisApplicationRepository applicationRepository;
    
    public List<ThesisDTO> getAllTheses() {
        return thesisRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ThesisDTO getThesisById(Long id) {
        Thesis thesis = thesisRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Thesis not found with id: " + id));
        return convertToDTO(thesis);
    }
    
    public ThesisDTO createThesis(ThesisDTO dto) {
        ThesisApplication application = applicationRepository.findById(dto.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
        
        Thesis thesis = new Thesis();
        thesis.setTitle(dto.getTitle());
        thesis.setContent(dto.getContent());
        thesis.setApplication(application);
        
        Thesis saved = thesisRepository.save(thesis);
        return convertToDTO(saved);
    }
    
    public ThesisDTO updateThesis(Long id, ThesisDTO dto) {
        Thesis thesis = thesisRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Thesis not found with id: " + id));
        
        thesis.setTitle(dto.getTitle());
        thesis.setContent(dto.getContent());
        
        Thesis updated = thesisRepository.save(thesis);
        return convertToDTO(updated);
    }
    
    public void deleteThesis(Long id) {
        Thesis thesis = thesisRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Thesis not found with id: " + id));
        thesisRepository.delete(thesis);
    }
    
    public ThesisDTO setGrade(Long id, Double grade) {
        Thesis thesis = thesisRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Thesis not found with id: " + id));
        thesis.setGrade(grade);
        Thesis updated = thesisRepository.save(thesis);
        return convertToDTO(updated);
    }
    
    public List<ThesisDTO> getThesesByGradeRange(Double minGrade, Double maxGrade) {
        return thesisRepository.findByGradeBetween(minGrade, maxGrade).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private ThesisDTO convertToDTO(Thesis thesis) {
        ThesisDTO dto = new ThesisDTO();
        dto.setId(thesis.getId());
        dto.setTitle(thesis.getTitle());
        dto.setContent(thesis.getContent());
        dto.setUploadedAt(thesis.getUploadedAt());
        dto.setApplicationId(thesis.getApplication().getId());
        dto.setApplicationTopic(thesis.getApplication().getTopic());
        dto.setGrade(thesis.getGrade());
        if (thesis.getDefense() != null) {
            dto.setDefenseId(thesis.getDefense().getId());
        }
        return dto;
    }
}
