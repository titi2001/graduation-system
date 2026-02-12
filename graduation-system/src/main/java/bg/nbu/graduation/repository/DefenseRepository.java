package bg.nbu.graduation.repository;

import bg.nbu.graduation.model.Defense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface DefenseRepository extends JpaRepository<Defense, Long> {
    
    List<Defense> findByDefenseDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT AVG(SIZE(d.theses)) FROM Defense d WHERE d.defenseDate BETWEEN :startDate AND :endDate")
    Double findAverageStudentsPerDefense(
        @Param("startDate") LocalDateTime startDate, 
        @Param("endDate") LocalDateTime endDate
    );
}
