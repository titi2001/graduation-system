package bg.nbu.graduation.service;

import bg.nbu.graduation.dto.ReviewDTO;
import bg.nbu.graduation.exception.ResourceNotFoundException;
import bg.nbu.graduation.model.Review;
import bg.nbu.graduation.model.Teacher;
import bg.nbu.graduation.model.Thesis;
import bg.nbu.graduation.repository.ReviewRepository;
import bg.nbu.graduation.repository.TeacherRepository;
import bg.nbu.graduation.repository.ThesisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewService {
    
    @Autowired
    private ReviewRepository reviewRepository;
    
    @Autowired
    private ThesisRepository thesisRepository;
    
    @Autowired
    private TeacherRepository teacherRepository;
    
    public List<ReviewDTO> getAllReviews() {
        return reviewRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ReviewDTO getReviewById(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + id));
        return convertToDTO(review);
    }
    
    public ReviewDTO createReview(ReviewDTO dto) {
        Thesis thesis = thesisRepository.findById(dto.getThesisId())
                .orElseThrow(() -> new ResourceNotFoundException("Thesis not found"));
        Teacher reviewer = teacherRepository.findById(dto.getReviewerId())
                .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));
        
        Review review = new Review();
        review.setReviewText(dto.getReviewText());
        review.setIsPositive(dto.getIsPositive());
        review.setThesis(thesis);
        review.setReviewer(reviewer);
        
        Review saved = reviewRepository.save(review);
        return convertToDTO(saved);
    }
    
    public ReviewDTO updateReview(Long id, ReviewDTO dto) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + id));
        
        review.setReviewText(dto.getReviewText());
        review.setIsPositive(dto.getIsPositive());
        
        Review updated = reviewRepository.save(review);
        return convertToDTO(updated);
    }
    
    public void deleteReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + id));
        reviewRepository.delete(review);
    }
    
    public Long getNegativeReviewsCount() {
        return reviewRepository.countNegativeReviews();
    }
    
    private ReviewDTO convertToDTO(Review review) {
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setReviewText(review.getReviewText());
        dto.setIsPositive(review.getIsPositive());
        dto.setSubmittedAt(review.getSubmittedAt());
        dto.setThesisId(review.getThesis().getId());
        dto.setReviewerId(review.getReviewer().getId());
        dto.setReviewerName(review.getReviewer().getName());
        return dto;
    }
}
