package com.unibridge_admin.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "resources") 
@Data
public class Resource {
    @Id
    private Long id; // No GeneratedValue to respect your existing TiDB IDs

    private String title;
    private String subject;
    private String category;
    
    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "file_path")
    private String filePath;

    @Column(name = "uploaded_by")
    private String uploadedBy;
}