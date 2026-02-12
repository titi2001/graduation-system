package bg.nbu.graduation.repository;

import bg.nbu.graduation.model.ApplicationStatus;
import bg.nbu.graduation.model.ThesisApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ThesisApplicationRepository extends JpaRepository<ThesisApplication, Long> {
    
    List<ThesisApplication> findByStatus(ApplicationStatus status);
    
    @Query("SELECT ta FROM ThesisApplication ta WHERE LOWER(ta.topic) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<ThesisApplication> findByTopicContaining(@Param("keyword") String keyword);
    
    @Query("SELECT ta FROM ThesisApplication ta WHERE ta.supervisor.id = :supervisorId AND ta.status = 'APPROVED'")
    List<ThesisApplication> findApprovedApplicationsBySupervisor(@Param("supervisorId") Long supervisorId);
    
    @Query("SELECT COUNT(ta) FROM ThesisApplication ta " +
           "JOIN ta.thesis t " +
           "WHERE t.grade IS NOT NULL AND ta.supervisor.id = :teacherId")
    Long countSuccessfulDefensesByTeacher(@Param("teacherId") Long teacherId);
}
