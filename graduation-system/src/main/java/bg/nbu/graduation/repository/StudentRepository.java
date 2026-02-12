package bg.nbu.graduation.repository;

import bg.nbu.graduation.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByFacultyNumber(String facultyNumber);
    boolean existsByFacultyNumber(String facultyNumber);
    
    @Query("SELECT s FROM Student s " +
           "JOIN s.thesisApplication ta " +
           "JOIN ta.thesis t " +
           "JOIN t.defense d " +
           "WHERE d.defenseDate BETWEEN :startDate AND :endDate")
    List<Student> findStudentsGraduatedBetween(
        @Param("startDate") LocalDateTime startDate, 
        @Param("endDate") LocalDateTime endDate
    );
}
