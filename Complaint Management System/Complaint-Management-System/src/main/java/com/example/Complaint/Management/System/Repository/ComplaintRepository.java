
package com.example.Complaint.Management.System.Repository;

import com.example.Complaint.Management.System.Model.Complaint;
import com.example.Complaint.Management.System.Model.User;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByUser(User user);

    List<Complaint> findByStatus(Complaint.ComplaintStatus status);

    List<Complaint> findByPriority(Complaint.Priority priority);

    // Search complaints by title (case-insensitive)
    List<Complaint> findByTitleContainingIgnoreCase(String keyword);
    // Dashboard: Count complaints by status
    long countByStatus(Complaint.ComplaintStatus status);
}
