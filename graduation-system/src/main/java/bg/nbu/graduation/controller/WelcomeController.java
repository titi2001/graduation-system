package bg.nbu.graduation.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class WelcomeController {
    
    @GetMapping("/")
    public Map<String, Object> welcome() {
        Map<String, Object> response = new HashMap<>();
        response.put("application", "Graduation Management System");
        response.put("version", "1.0.0");
        response.put("status", "running");
        
        Map<String, String> endpoints = new HashMap<>();
        endpoints.put("Authentication", "/api/auth/login");
        endpoints.put("Students", "/api/students");
        endpoints.put("Teachers", "/api/teachers");
        endpoints.put("Applications", "/api/applications");
        endpoints.put("Theses", "/api/theses");
        endpoints.put("Reviews", "/api/reviews");
        endpoints.put("Defenses", "/api/defenses");
        endpoints.put("Reports", "/api/reports");
        endpoints.put("H2 Console", "/h2-console");
        
        response.put("endpoints", endpoints);
        response.put("documentation", "See README.md and API_EXAMPLES.md for usage details");
        
        return response;
    }
}
