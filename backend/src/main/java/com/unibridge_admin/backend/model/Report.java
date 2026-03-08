package com.unibridge_admin.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "report") // Matching your exact table name
@Data
public class Report {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "reported_by")
    private Long reportedBy;

    private String category;
    
    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "resource_id")
    private Long resourceId;
}