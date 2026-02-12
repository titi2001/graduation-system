package bg.nbu.graduation.repository;

import bg.nbu.graduation.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    
    @Query("SELECT COUNT(r) FROM Review r WHERE r.isPositive = false")
    Long countNegativeReviews();
}
