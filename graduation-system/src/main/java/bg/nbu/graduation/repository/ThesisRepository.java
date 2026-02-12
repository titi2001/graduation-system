package bg.nbu.graduation.repository;

import bg.nbu.graduation.model.Thesis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ThesisRepository extends JpaRepository<Thesis, Long> {
    
    @Query("SELECT t FROM Thesis t WHERE t.grade BETWEEN :minGrade AND :maxGrade")
    List<Thesis> findByGradeBetween(@Param("minGrade") Double minGrade, @Param("maxGrade") Double maxGrade);
}
