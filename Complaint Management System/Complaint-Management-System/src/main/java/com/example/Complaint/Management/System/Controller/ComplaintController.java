package com.example.Complaint.Management.System.Controller;


import com.example.Complaint.Management.System.Model.Complaint;
import com.example.Complaint.Management.System.Service.ComplaintService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    public record ComplaintRequest(

            @NotBlank(message = "Title is required")
            String title,

            @NotBlank(message = "Description is required")
            @Size(max = 1000, message = "Description cannot exceed 1000 characters")
            String description

    ) {}

    // Submit complaint
    @PostMapping
    public ResponseEntity<Complaint> createComplaint(
            @Valid @RequestBody ComplaintRequest request,
            Authentication authentication) {

        Complaint complaint = complaintService.createComplaint(
                request.title(),
                request.description(),
                authentication.getName()
        );

        return ResponseEntity.ok(complaint);
    }

    // View my complaints
    @GetMapping("/my")
    public ResponseEntity<List<Complaint>> getMyComplaints(
            Authentication authentication) {

        return ResponseEntity.ok(
                complaintService.getMyComplaints(authentication.getName())
        );
    }

    // Update complaint
    @PutMapping("/{id}")
    public ResponseEntity<Complaint> updateComplaint(
            @PathVariable Long id,
            @Valid @RequestBody ComplaintRequest request,
            Authentication authentication) {

        Complaint complaint = complaintService.updateComplaint(
                id,
                request.title(),
                request.description(),
                authentication.getName()
        );

        return ResponseEntity.ok(complaint);
    }

    // Delete complaint
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteComplaint(
            @PathVariable Long id,
            Authentication authentication) {

        complaintService.deleteComplaint(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok("Complaint deleted successfully");
    }
}

