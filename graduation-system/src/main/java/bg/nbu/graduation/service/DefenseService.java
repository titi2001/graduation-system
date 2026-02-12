package bg.nbu.graduation.service;

import bg.nbu.graduation.dto.DefenseDTO;
import bg.nbu.graduation.exception.ResourceNotFoundException;
import bg.nbu.graduation.model.Defense;
import bg.nbu.graduation.model.Teacher;
import bg.nbu.graduation.repository.DefenseRepository;
import bg.nbu.graduation.repository.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DefenseService {
    
    @Autowired
    private DefenseRepository defenseRepository;
    
    @Autowired
    private TeacherRepository teacherRepository;
    
    public List<DefenseDTO> getAllDefenses() {
        return defenseRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public DefenseDTO getDefenseById(Long id) {
        Defense defense = defenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Defense not found with id: " + id));
        return convertToDTO(defense);
    }
    
    public DefenseDTO createDefense(DefenseDTO dto) {
        Defense defense = new Defense();
        defense.setDefenseDate(dto.getDefenseDate());
        
        if (dto.getTeacherIds() != null && !dto.getTeacherIds().isEmpty()) {
            List<Teacher> teachers = teacherRepository.findAllById(dto.getTeacherIds());
            defense.setTeachers(teachers);
        }
        
        Defense saved = defenseRepository.save(defense);
        return convertToDTO(saved);
    }
    
    public DefenseDTO updateDefense(Long id, DefenseDTO dto) {
        Defense defense = defenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Defense not found with id: " + id));
        
        defense.setDefenseDate(dto.getDefenseDate());
        
        if (dto.getTeacherIds() != null && !dto.getTeacherIds().isEmpty()) {
            List<Teacher> teachers = teacherRepository.findAllById(dto.getTeacherIds());
            defense.setTeachers(teachers);
        }
        
        Defense updated = defenseRepository.save(defense);
        return convertToDTO(updated);
    }
    
    public void deleteDefense(Long id) {
        Defense defense = defenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Defense not found with id: " + id));
        defenseRepository.delete(defense);
    }
    
    public Double getAverageStudentsPerDefense(LocalDateTime startDate, LocalDateTime endDate) {
        Double average = defenseRepository.findAverageStudentsPerDefense(startDate, endDate);
        return average != null ? average : 0.0;
    }
    
    private DefenseDTO convertToDTO(Defense defense) {
        DefenseDTO dto = new DefenseDTO();
        dto.setId(defense.getId());
        dto.setDefenseDate(defense.getDefenseDate());
        
        if (defense.getTeachers() != null) {
            dto.setTeacherIds(defense.getTeachers().stream()
                    .map(Teacher::getId)
                    .collect(Collectors.toList()));
            dto.setTeacherNames(defense.getTeachers().stream()
                    .map(Teacher::getName)
                    .collect(Collectors.toList()));
        }
        
        if (defense.getTheses() != null) {
            dto.setThesisIds(defense.getTheses().stream()
                    .map(thesis -> thesis.getId())
                    .collect(Collectors.toList()));
        }
        
        return dto;
    }
}
