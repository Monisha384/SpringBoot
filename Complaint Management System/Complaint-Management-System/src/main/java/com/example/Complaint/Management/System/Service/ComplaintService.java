
package com.example.Complaint.Management.System.Service;

import com.example.Complaint.Management.System.Model.Complaint;
import com.example.Complaint.Management.System.Model.User;
import com.example.Complaint.Management.System.Repository.ComplaintRepository;
import com.example.Complaint.Management.System.Repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintService(ComplaintRepository complaintRepository,
                            UserRepository userRepository) {
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    // Submit complaint
    public Complaint createComplaint(String title, String description, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Complaint complaint = Complaint.builder()
                .title(title)
                .description(description)
                .user(user)
                .build();

        return complaintRepository.save(complaint);
    }

    // View my complaints
    public List<Complaint> getMyComplaints(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return complaintRepository.findByUser(user);
    }

    // Admin: View all complaints
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
    // Admin: Dashboard summary counts
    public long getTotalComplaints() {
        return complaintRepository.count();
    }

    public long getPendingComplaints() {
        return complaintRepository.countByStatus(
                Complaint.ComplaintStatus.PENDING);
    }

    public long getInProgressComplaints() {
        return complaintRepository.countByStatus(
                Complaint.ComplaintStatus.IN_PROGRESS);
    }

    public long getResolvedComplaints() {
        return complaintRepository.countByStatus(
                Complaint.ComplaintStatus.RESOLVED);
    }

    public long getRejectedComplaints() {
        return complaintRepository.countByStatus(
                Complaint.ComplaintStatus.REJECTED);
    }
    // Admin: Get complaints with pagination
    public Page<Complaint> getComplaintsWithPagination(Pageable pageable) {
        return complaintRepository.findAll(pageable);
    }

    // Admin: Filter by status
    public List<Complaint> getComplaintsByStatus(
            Complaint.ComplaintStatus status) {
        return complaintRepository.findByStatus(status);
    }

    // Admin: Filter by priority
    public List<Complaint> getComplaintsByPriority(
            Complaint.Priority priority) {
        return complaintRepository.findByPriority(priority);
    }
    // Admin: Search complaints by title
    public List<Complaint> searchComplaints(String keyword) {
        return complaintRepository.findByTitleContainingIgnoreCase(keyword);
    }

    // Update own complaint
    @Transactional
    public Complaint updateComplaint(Long id, String title,
                                     String description, String email) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        if (!complaint.getUser().getEmail().equals(email)) {
            throw new RuntimeException("You cannot update this complaint");
        }

        if (complaint.getStatus() != Complaint.ComplaintStatus.PENDING) {
            throw new RuntimeException("Only pending complaints can be updated");
        }

        complaint.setTitle(title);
        complaint.setDescription(description);

        return complaintRepository.save(complaint);
    }

    // Delete own complaint
    public void deleteComplaint(Long id, String email) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        if (!complaint.getUser().getEmail().equals(email)) {
            throw new RuntimeException("You cannot delete this complaint");
        }

        if (complaint.getStatus() != Complaint.ComplaintStatus.PENDING) {
            throw new RuntimeException("Only pending complaints can be deleted");
        }

        complaintRepository.delete(complaint);
    }

    // Admin: Update complaint status
    public Complaint updateStatus(Long id, Complaint.ComplaintStatus status) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setStatus(status);
        return complaintRepository.save(complaint);
    }

    // Admin: Update complaint priority
    public Complaint updatePriority(Long id, Complaint.Priority priority) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setPriority(priority);
        return complaintRepository.save(complaint);
    }
}
