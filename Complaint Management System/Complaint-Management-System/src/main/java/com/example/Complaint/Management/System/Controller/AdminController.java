
package com.example.Complaint.Management.System.Controller;

import com.example.Complaint.Management.System.Model.Complaint;
import com.example.Complaint.Management.System.Service.ComplaintService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ComplaintService complaintService;

    public AdminController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    // View all complaints
    @GetMapping("/complaints")
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(
                complaintService.getAllComplaints()
        );
    }
    // Admin: Dashboard summary
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Long>> getDashboardSummary() {

        Map<String, Long> summary = Map.of(
                "totalComplaints", complaintService.getTotalComplaints(),
                "pending", complaintService.getPendingComplaints(),
                "inProgress", complaintService.getInProgressComplaints(),
                "resolved", complaintService.getResolvedComplaints(),
                "rejected", complaintService.getRejectedComplaints()
        );

        return ResponseEntity.ok(summary);
    }
    // Admin: Get complaints with pagination
    @GetMapping("/complaints/page")
    public ResponseEntity<Page<Complaint>> getComplaintsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        Pageable pageable = PageRequest.of(page, size);

        return ResponseEntity.ok(
                complaintService.getComplaintsWithPagination(pageable)
        );
    }
    // Filter complaints by status
    @GetMapping("/complaints/status")
    public ResponseEntity<List<Complaint>> getComplaintsByStatus(
            @RequestParam Complaint.ComplaintStatus status) {
        return ResponseEntity.ok(
                complaintService.getComplaintsByStatus(status)
        );
    }

    // Filter complaints by priority
    @GetMapping("/complaints/priority")
    public ResponseEntity<List<Complaint>> getComplaintsByPriority(
            @RequestParam Complaint.Priority priority) {
        return ResponseEntity.ok(
                complaintService.getComplaintsByPriority(priority)
        );
    }

    // Search complaints by title
    @GetMapping("/complaints/search")
    public ResponseEntity<List<Complaint>> searchComplaints(
            @RequestParam String keyword) {
        return ResponseEntity.ok(
                complaintService.searchComplaints(keyword)
        );
    }

    // Update complaint status
    @PutMapping("/complaints/{id}/status")
    public ResponseEntity<Complaint> updateStatus(
            @PathVariable Long id,
            @RequestParam Complaint.ComplaintStatus status) {
        return ResponseEntity.ok(
                complaintService.updateStatus(id, status)
        );
    }

    // Update complaint priority
    @PutMapping("/complaints/{id}/priority")
    public ResponseEntity<Complaint> updatePriority(
            @PathVariable Long id,
            @RequestParam Complaint.Priority priority) {
        return ResponseEntity.ok(
                complaintService.updatePriority(id, priority)
        );
    }
}
